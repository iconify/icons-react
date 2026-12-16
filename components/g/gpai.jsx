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
		"content": `<style>.jfhngjbab {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.866 29.086a2.5 2.5 0 0 1-1.835.774c-1.415 0-2.587-1.172-2.587-2.61v-9.11m-5.529 0v11.72m-3.317-11.72h13.268m-23.521-.608V30.8a4.423 4.423 0 0 1-4.422 4.422a4.4 4.4 0 0 1-3.128-1.295");
}

.lqvfd5c1r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.387 12.778S16.964 17.804 16.964 24s4.423 11.222 4.423 11.222m17.69-22.444S43.5 17.804 43.5 24s-4.423 11.222-4.423 11.222");
}

.tvjcrmxtd {
  width: 8.845px;
  height: 11.72px;
  x: 4.5px;
  y: 17.532px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4.423px;
  ry: 4.423px;
}
</style><path class="jfhngjbab"/><rect transform="matrix(-1 0 0 -1 17.845 46.784)" class="tvjcrmxtd"/><path class="lqvfd5c1r"/>`,
		"fallback": "arcticons:gpai",
	});
}

export default Component;
