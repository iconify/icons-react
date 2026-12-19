import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u6ym4nbue.css';
import '../../css/l/lqtr1h_1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u6ym4nbue"/><path class="lqtr1h_1e"/></g>`,
		"fallback": "fmicon:toggle-off-broken",
	});
}

export default Component;
