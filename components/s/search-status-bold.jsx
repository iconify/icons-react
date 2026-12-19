import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yye94fbcc.css';
import '../../css/j/jud_pkbyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yye94fbcc"/><path class="jud_pkbyg"/></g>`,
		"fallback": "fmicon:search-status-bold",
	});
}

export default Component;
