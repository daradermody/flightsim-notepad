use tauri_plugin_store::StoreExt;
use tauri::Manager;
use serde_json::json;

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
  tauri::Builder::default()
    .plugin(tauri_plugin_window_state::Builder::default().build())
    .plugin(tauri_plugin_store::Builder::default().build())
    .invoke_handler(tauri::generate_handler![greet])
    .setup(|app| {
      let store = app.store("app_data.json")?;
      let always_on_top = store.get("alwaysOnTop").unwrap_or(json!(false)).as_bool().unwrap_or(false);

      let window = app.get_webview_window("main").unwrap();
      window.set_always_on_top(always_on_top)?;
      Ok(())
    })
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}
