import {fileURLToPath} from 'node:url'
const folder=fileURLToPath(new URL('../',import.meta.url))
export const preview=folder.endsWith('/tokyo-platform/apps/harajuku/')?'../../preview':'preview'
