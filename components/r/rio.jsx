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
		"content": `<style>.fmbyjtbjz {
  cx: 14.891px;
  cy: 25.864px;
  r: 5.391px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.m2pkn3tby {
  cx: 31.756px;
  cy: 17.766px;
  r: 6.745px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pgd_hgbci {
  width: 42.24px;
  height: 42.24px;
  x: 2.88px;
  y: 2.88px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4.566px;
  ry: 4.566px;
}

.su6m72v2c {
  cx: 27.912px;
  cy: 33.647px;
  r: 3.332px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><circle class="su6m72v2c"/><circle class="m2pkn3tby"/><circle class="fmbyjtbjz"/><rect class="pgd_hgbci"/>`,
		"fallback": "arcticons:rio",
	});
}

export default Component;
