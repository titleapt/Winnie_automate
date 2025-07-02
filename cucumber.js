module.exports = {
    default: {
        require: [
            'src/steps/**/*.ts',
            'src/support/**/*.ts'
        ],
        format: ['@cucumber/pretty-formatter'],
        paths: ['src/features/**/*.feature'],
        publishQuiet: true,
        requireModule: ['ts-node/register'],
        parallel: 1,
        timeout: 20000,
    }
}
