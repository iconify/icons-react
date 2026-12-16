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
		"content": `<style>.acvpg03ym {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13.5 24h4m17-5c-4 0-7-.5-7 2c0 3-5 3-5 3s4.5 0 4.5 2c0 2.5 1 3 4 3");
}

.hpket74-l {
  cx: 11px;
  cy: 24px;
  r: 2.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ifo2fkb5f {
  cx: 33.5px;
  cy: 29px;
  r: 2.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ja38j_eim {
  cx: 20px;
  cy: 24px;
  r: 2.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.s-ggn6ubb {
  cx: 37px;
  cy: 19px;
  r: 2.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><circle class="s-ggn6ubb"/><circle class="hpket74-l"/><circle class="ja38j_eim"/><circle class="ifo2fkb5f"/><path class="acvpg03ym"/>`,
		"fallback": "arcticons:n8n",
	});
}

export default Component;
