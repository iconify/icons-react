import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tdsdo0bzn.css';
import '../../css/y/y_w5x4jkz.css';
import '../../css/w/w8r8t-got.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tdsdo0bzn"/><path class="y_w5x4jkz"/><path class="w8r8t-got"/><path class="tdsdo0bzn"/><path class="y_w5x4jkz"/><path class="w8r8t-got"/></g>`,
		"fallback": "kineticons:template-duotone",
	});
}

export default Component;
