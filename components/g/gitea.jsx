import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.dw8zeobxf {
  cx: 28.4px;
  cy: 27.435px;
  r: 1px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ftb7s_bvw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.97 26S9 25 8.5 20s4.5-5 4.5-5m15-1.5v5");
}

.j9o1-fbvm {
  cx: 24.746px;
  cy: 25.808px;
  r: 1px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.k8u77ib-c {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.5 12s10 1.5 15.5 1.5s12.5-1.5 13.5-1c.5.5 1 1 1 4s-6 19.5-9 19.5h-11c-2.112 0-6-3.5-7-7m-.53-3C13.5 22.5 13.5 19 13 15");
}

.q3-cp_kun {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.317 22.918a1 1 0 0 1 .507 1.32");
}

.ra7_qg_7a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.5 29c-6 0-9.627-5.658-9.961-9s1.46-8 6.96-8");
}

.sj00cnb9f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m29.317 22.918l-1.827-.814M28 18.5l-1.017 2.284m-.813 1.826l-1.017 2.285");
}

.ter76212q {
  width: 11px;
  height: 11px;
  x: 22.09px;
  y: 18.838px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.u_jo36xpn {
  cx: 26.576px;
  cy: 21.697px;
  r: 1px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.v-_y2fzzg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m29.824 24.238l-1.017 2.284");
}
</style><path class="ra7_qg_7a"/><path class="ftb7s_bvw"/><path class="k8u77ib-c"/><rect transform="rotate(-66 27.59 24.338)" class="ter76212q"/><path class="sj00cnb9f"/><circle class="j9o1-fbvm"/><circle class="u_jo36xpn"/><path class="q3-cp_kun"/><circle class="dw8zeobxf"/><path class="v-_y2fzzg"/>`,
		"fallback": "arcticons:gitea",
	});
}

export default Component;
