use serde::{Deserialize, Serialize};
use tauri::State;

use crate::db::connection::DatabaseState;

#[derive(Serialize, Deserialize, Debug)]
pub struct SqlResult {
    pub rows: Vec<Vec<serde_json::Value>>,
}

fn json_to_rusqlite(val: &serde_json::Value) -> Box<dyn rusqlite::types::ToSql> {
    match val {
        serde_json::Value::Null => Box::new(rusqlite::types::Null),
        serde_json::Value::Bool(b) => Box::new(*b),
        serde_json::Value::Number(n) => {
            if let Some(i) = n.as_i64() {
                Box::new(i)
            } else if let Some(f) = n.as_f64() {
                Box::new(f)
            } else {
                Box::new(rusqlite::types::Null)
            }
        }
        serde_json::Value::String(s) => Box::new(s.clone()),
        _ => Box::new(val.to_string()),
    }
}

fn row_value_to_json(
    row: &rusqlite::Row,
    idx: usize,
) -> Result<serde_json::Value, rusqlite::Error> {
    // Try each type in order
    if let Ok(v) = row.get::<_, Option<i64>>(idx) {
        return Ok(v.map_or(serde_json::Value::Null, |i| {
            serde_json::Value::Number(i.into())
        }));
    }
    if let Ok(v) = row.get::<_, Option<f64>>(idx) {
        return Ok(v.map_or(serde_json::Value::Null, |f| {
            serde_json::json!(f)
        }));
    }
    if let Ok(v) = row.get::<_, Option<String>>(idx) {
        return Ok(v.map_or(serde_json::Value::Null, serde_json::Value::String));
    }
    Ok(serde_json::Value::Null)
}

#[tauri::command]
pub fn execute_sql(
    state: State<'_, DatabaseState>,
    sql: String,
    params: Vec<serde_json::Value>,
    method: String,
) -> Result<SqlResult, String> {
    let db = state.db.lock().map_err(|e| e.to_string())?;

    let rusqlite_params: Vec<Box<dyn rusqlite::types::ToSql>> =
        params.iter().map(json_to_rusqlite).collect();

    let param_refs: Vec<&dyn rusqlite::types::ToSql> =
        rusqlite_params.iter().map(|p| p.as_ref()).collect();

    match method.as_str() {
        "run" => {
            db.connection
                .execute(&sql, param_refs.as_slice())
                .map_err(|e| e.to_string())?;
            Ok(SqlResult { rows: vec![] })
        }
        "all" | "get" => {
            let mut stmt = db.connection.prepare(&sql).map_err(|e| e.to_string())?;
            let column_count = stmt.column_count();

            let rows = stmt
                .query_map(param_refs.as_slice(), |row| {
                    let mut values = Vec::new();
                    for i in 0..column_count {
                        values.push(row_value_to_json(row, i).unwrap_or(serde_json::Value::Null));
                    }
                    Ok(values)
                })
                .map_err(|e| e.to_string())?
                .collect::<Result<Vec<_>, _>>()
                .map_err(|e| e.to_string())?;

            Ok(SqlResult { rows })
        }
        _ => Err(format!("Unknown method: {}", method)),
    }
}
