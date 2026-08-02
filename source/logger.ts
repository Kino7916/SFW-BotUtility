import chalk from 'chalk'

export class Logger {
    private readonly debugEnabled = process.env.NODE_ENV === 'development'

    public info(...message: any[]) {
        console.log(
            chalk.blueBright(`[${Temporal.Now.plainDateTimeISO()}]:`),
            chalk.blueBright(...message)
        )
    }

    public error(...message: any[]) {
        console.log(
            chalk.redBright(`[${Temporal.Now.plainDateTimeISO()}]:`),
            chalk.redBright(...message)
        )
    }
}
export const log = new Logger()