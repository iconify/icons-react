import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vuh9-g83d.css';
import '../../css/q/qwo_2ccds.css';
import '../../css/m/mn1iivbdk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vuh9-g83d"/><path class="qwo_2ccds"/><path class="mn1iivbdk"/></g>`,
		"fallback": "fmicon:archive-twotone",
	});
}

export default Component;
