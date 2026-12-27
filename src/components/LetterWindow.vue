<template>
  <svg ref="cover" class="letter-window" aria-hidden="true">
    <path ref="opening" :d="`${surroundings}${shape.path}`" fill-rule="evenodd" />
  </svg>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { LetterShape } from '@/data/letterShapes'

export interface LetterArea {
  left: number
  top: number
  width: number
  height: number
}

const coverageMargin = 1.15

export default defineComponent({
  name: 'LetterWindow',
  props: {
    shape: {
      type: Object as PropType<LetterShape>,
      required: true,
    },
  },
  data() {
    return {
      surroundings: 'M-20000-20000H20000V20000H-20000Z',
    }
  },
  methods: {
    open(progress: number, area: LetterArea, descent = 0) {
      const cover = this.$refs.cover as SVGSVGElement
      const { width, height, focusX, focusY, focusReach } = this.shape
      const scaleX = area.width / width
      const scaleY = area.height / height
      const fullZoom =
        coverageMargin *
        Math.max(
          cover.clientWidth / (2 * focusReach * scaleX),
          cover.clientHeight / (2 * focusReach * scaleY)
        )
      const zoom = fullZoom ** progress
      const approach = (1 - 1 / zoom) / (1 - 1 / fullZoom)
      const startX = area.left + focusX * scaleX
      const hiddenDistance = cover.clientHeight - area.top
      const startY = area.top + focusY * scaleY + hiddenDistance * descent
      const currentX = startX + (cover.clientWidth / 2 - startX) * approach
      const currentY = startY + (cover.clientHeight / 2 - startY) * approach
      const horizontal = scaleX * zoom
      const vertical = scaleY * zoom

      ;(this.$refs.opening as SVGPathElement).setAttribute(
        'transform',
        `matrix(${horizontal} 0 0 ${vertical} ${currentX - focusX * horizontal} ${currentY - focusY * vertical})`
      )
    },
  },
})
</script>

<style scoped lang="scss">
.letter-window {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  fill: var(--color-background);
  pointer-events: none;
}
</style>
