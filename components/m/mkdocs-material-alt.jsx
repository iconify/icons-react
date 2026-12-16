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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.lkvgipb1h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 22c3.5-3 7.5-4 12-4v15M24 22c-3.5-3-7.5-4-12-4v15m12 4c3.5-3 7.5-4 12-4m-12 4c-3.5-3-7.5-4-12-4m12 4V22");
}

.uor3ly1nk {
  cx: 24px;
  cy: 13px;
  r: 3.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><circle class="cpk0fnbgt"/><circle class="uor3ly1nk"/><path class="lkvgipb1h"/>`,
		"fallback": "arcticons:mkdocs-material-alt",
	});
}

export default Component;
