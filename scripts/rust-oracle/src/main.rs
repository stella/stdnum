use std::error::Error;
use std::io::{self, Read, Write};
use std::str::FromStr;

fn main() -> Result<(), Box<dyn Error>> {
  let format = std::env::args()
    .nth(1)
    .ok_or("Usage: stdnum-oracle <format>")?;
  let is_valid: fn(&str) -> bool = match format.as_str() {
    "iban" => |value| iban::Iban::from_str(value).is_ok(),
    "luhn" => |value| luhn::valid(value),
    _ => return Err(format!("Unknown format: {format}").into()),
  };

  let mut input = String::new();
  io::stdin().read_to_string(&mut input)?;
  let values: Vec<String> = serde_json::from_str(&input)?;

  let mut output = io::stdout().lock();
  for value in &values {
    writeln!(output, "{}", u8::from(is_valid(value)))?;
  }
  Ok(())
}
