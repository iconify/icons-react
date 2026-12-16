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
		"content": `<style>.a74pm8byd {
  width: 15px;
  height: 15px;
  x: 23.15px;
  y: 15.45px;
  rx: 3.2px;
}

.cboff3byk {
  width: 9.6px;
  height: 9.6px;
  x: 25.85px;
  y: 18.15px;
  rx: 1.6px;
}

.czdocj6ar {
  width: 3px;
  height: 5.2px;
  x: 7.85px;
  y: 20.35px;
  rx: 1.1px;
}

.s88o0abab {
  d: path("m12.95 20.19l8.1-1.68q.8-.16.8.64v7.6q0 .8-.8.64l-8.1-1.68q-.8-.16-.8-.96v-3.6q0-.8.8-.96");
}

.y9tr6bcfx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.yew9-qbnc {
  d: path("m19 30.42l-4 8.78m6.19-9.72l4.01 9.72");
}
</style><g class="y9tr6bcfx"><g transform="rotate(-35 24 24)"><rect class="czdocj6ar"/><path class="s88o0abab"/><rect class="a74pm8byd"/><rect class="cboff3byk"/></g><path class="yew9-qbnc"/></g>`,
		"fallback": "arcticons:tellyscope",
	});
}

export default Component;
