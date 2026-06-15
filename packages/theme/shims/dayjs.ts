import dayjsModule from 'dayjs/dayjs.min.js'

const dayjsImport = dayjsModule as typeof import('dayjs') & {
  default?: typeof import('dayjs')
}
const dayjs = dayjsImport.default ?? dayjsImport

export default dayjs
export * from 'dayjs/dayjs.min.js'
