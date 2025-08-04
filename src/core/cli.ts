export const Colors = {
    Reset: '\x1b[0m',
    Bright: '\x1b[1m',
    Dim: '\x1b[2m',
    Underscore: '\x1b[4m',
    Blink: '\x1b[5m',
    Reverse: '\x1b[7m',
    Hidden: '\x1b[8m',

    // Couleurs de texte
    FgBlack: '\x1b[30m',
    FgRed: '\x1b[31m',
    FgGreen: '\x1b[32m',
    FgYellow: '\x1b[33m',
    FgBlue: '\x1b[34m',
    FgMagenta: '\x1b[35m',
    FgCyan: '\x1b[36m',
    FgWhite: '\x1b[37m',

    // Couleurs de fond
    BgBlack: '\x1b[40m',
    BgRed: '\x1b[41m',
    BgGreen: '\x1b[42m',
    BgYellow: '\x1b[43m',
    BgBlue: '\x1b[44m',
    BgMagenta: '\x1b[45m',
    BgCyan: '\x1b[46m',
    BgWhite: '\x1b[47m',
};

export class CLI {
    private static applyStyle(message: string, ...styles: string[]): string {
        const reset = Colors.Reset;
        const combinedStyles = styles.join('');
        return `${combinedStyles}${message}${reset}`;
    }

    static success(message: string) {
        console.log(this.applyStyle(`✔️  ${message}`, Colors.FgGreen));
    }

    static error(message: string) {
        console.log(this.applyStyle(`❌  ${message}`, Colors.FgRed));
    }

    static warn(message: string) {
        console.log(this.applyStyle(`⚠️  ${message}`, Colors.FgYellow));
    }

    static info(message: string) {
        console.log(this.applyStyle(`ℹ️  ${message}`, Colors.FgBlue));
    }

    static title(message: string) {
        console.log(this.applyStyle(message, Colors.FgMagenta, Colors.Bright));
    }

    static custom(message: string, color: keyof typeof Colors, bgColor?: keyof typeof Colors) {
        const colorCode = Colors[color] || '';
        const bgColorCode = bgColor ? Colors[bgColor] : '';
        console.log(this.applyStyle(message, colorCode, bgColorCode));
    }
}
