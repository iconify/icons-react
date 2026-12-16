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
		"content": `<style>.biz6d30wa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.25 17.915c.137 6.347-1.602 9.973-5.665 11.972");
}

.d06xtcbsu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4m2 16.706h11.543");
}

.hxfn9icxb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.207 20.919c.505 3.095 2.097 7.116 5.815 8.84m2.124-9.226h3.969c-.962 2.353-2.177 3.786-4.012 5.17m1.823-7.423l.88 1.094m-.515 4.549v6.157m.258-6.48c.6.595 1.253 1.24 1.78 1.953m1.254 1.345v-6.494H36.5v6.494m-5.917-3.664H36.5m-5.917 2.89H36.5m-2.974-7.935v11.896");
}
</style><path class="d06xtcbsu"/><path class="biz6d30wa"/><path class="hxfn9icxb"/>`,
		"fallback": "arcticons:netease-dashen",
	});
}

export default Component;
