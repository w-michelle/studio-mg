import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schema} from './schemaTypes'
import {colorInput} from '@sanity/color-input'
import {structure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'nss',

  projectId: '9ygzq1ch',
  dataset: 'production',

  plugins: [structureTool({structure}), visionTool(), colorInput()],

  schema: {
    types: schema.types,
  },
})
