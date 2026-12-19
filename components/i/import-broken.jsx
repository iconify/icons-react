import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dffo7cczk.css';
import '../../css/m/m0so-_bqx.css';
import '../../css/q/qy3tcvltl.css';
import '../../css/c/cuppt4bmo.css';
import '../../css/o/ojur59wzu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="dffo7cczk"/><path class="m0so-_bqx"/><path class="qy3tcvltl"/><path class="cuppt4bmo"/><path class="ojur59wzu"/></g>`,
		"fallback": "fmicon:import-broken",
	});
}

export default Component;
