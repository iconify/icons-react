import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/ynq19259f.css';
import '../../css/x/xamd87kew.css';
import '../../css/g/gzcjkmbvg.css';
import '../../css/w/w9fvupbqj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ynq19259f"/><path class="xamd87kew"/><path class="gzcjkmbvg"/><path class="w9fvupbqj"/></g>`,
		"fallback": "fmicon:menu-settings-twotone",
	});
}

export default Component;
