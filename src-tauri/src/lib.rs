mod commands;
mod db;

use db::connection::{Database, DatabaseState};
use std::sync::Mutex;
use tauri::Manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let app_data_dir = app
                .path()
                .app_local_data_dir()
                .expect("Failed to get app data directory");

            std::fs::create_dir_all(&app_data_dir)
                .expect("Failed to create app data directory");

            let database =
                Database::new(&app_data_dir).expect("Failed to initialize database");

            app.manage(DatabaseState {
                db: Mutex::new(database),
            });

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![commands::entries::execute_sql,])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
