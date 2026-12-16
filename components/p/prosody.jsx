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
		"content": `<style>.g4aw04b2l {
  width: 17.5px;
  height: 17.5px;
  x: 25px;
  y: 25px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 5px;
  ry: 5px;
}

.iw5z6pb0f {
  width: 17.5px;
  height: 17.5px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 5px;
  ry: 5px;
}

.jygco1bkh {
  width: 17.5px;
  height: 17.5px;
  x: 25px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 5px;
  ry: 5px;
}

.othwwvi9x {
  width: 17.5px;
  height: 17.5px;
  x: 5.5px;
  y: 25px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 5px;
  ry: 5px;
}
</style><rect class="iw5z6pb0f"/><rect class="jygco1bkh"/><rect class="othwwvi9x"/><rect class="g4aw04b2l"/>`,
		"fallback": "arcticons:prosody",
	});
}

export default Component;
