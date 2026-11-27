export interface Logger {
  log(message: string): void
}

export class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(`[log] ${message}`)
  }
}

export class SilentLogger implements Logger {
  log(message: string): void {}
}

// Pour aller plus loin : préfixe chaque message avec l'heure
export class TimestampLogger implements Logger {
  log(message: string): void {
    const time = new Date().toLocaleTimeString('fr-FR')
    console.log(`[${time}] ${message}`)
  }
}
