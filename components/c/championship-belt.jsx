import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/ztxhd8k6d.css';
import '../../css/s/soph0zjhx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ztxhd8k6d"/><path class="soph0zjhx"/></g>`,
		"fallback": "nodo:championship-belt",
	});
}

export default Component;
