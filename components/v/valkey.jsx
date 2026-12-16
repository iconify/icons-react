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
		"content": `<style>.bx8vzobyz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.309 30.751v-13.5L24 10.501l11.692 6.75v13.5l-9.75 5.628m-13.045 1.724l-6.662-3.846M24 44.513l-5.846-3.375m.001-7.013v7.013M12.309 30.75l5.846 3.375");
}

.hxgtt5bhd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M6.236 34.256V13.743L24 3.487l17.765 10.256v20.513L24 44.512");
}

.u3blvbnfk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.059 31.245a7.5 7.5 0 1 1 3.882 0m0 0v5.135m-3.882-5.135l-.03 2.88");
}

.wzg4aubzr {
  cx: 24px;
  cy: 24px;
  r: 2.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="hxgtt5bhd"/><path class="bx8vzobyz"/><circle class="wzg4aubzr"/><path class="u3blvbnfk"/>`,
		"fallback": "arcticons:valkey",
	});
}

export default Component;
