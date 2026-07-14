import type { ComponentType } from "react"
import { Consulta01View } from "./consulta-01"
import { Consulta02View } from "./consulta-02"
import { Consulta03View } from "./consulta-03"
import { Consulta04View } from "./consulta-04"
import { Consulta05View } from "./consulta-05"
import { Consulta06View } from "./consulta-06"
import { Consulta07View } from "./consulta-07"
import { Consulta08View } from "./consulta-08"
import { Consulta09View } from "./consulta-09"
import { Consulta10View } from "./consulta-10"

export const CONSULTA_VIEWS: Record<number, ComponentType> = {
  1: Consulta01View,
  2: Consulta02View,
  3: Consulta03View,
  4: Consulta04View,
  5: Consulta05View,
  6: Consulta06View,
  7: Consulta07View,
  8: Consulta08View,
  9: Consulta09View,
  10: Consulta10View,
}
