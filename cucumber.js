const { setDefaultTimeout } = require("@cucumber/cucumber");

module.exports = {
    default: {
        require: [
            'src/step_definitions/**/*.ts',
            'src/support/**/*.ts'
        ],
        formatOptions: {
            snippetInterface: 'async-await'
        },
        format: [
            '@cucumber/pretty-formatter',
        ],
        requireModule: ['ts-node/register'],
        parallel: 1,
        timeout: 10000,
    }
}
