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
		"content": `<style>.m02s3qbmo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.112 12.314h15.776v23.371H16.112zm0 7.742h15.775");
}

.qz3eg4w0f {
  width: 39px;
  height: 31.405px;
  x: 4.5px;
  y: 8.297px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}
</style><rect transform="rotate(90 24 24)" class="qz3eg4w0f"/><path class="m02s3qbmo"/>`,
		"fallback": "arcticons:opencode",
	});
}

export default Component;
