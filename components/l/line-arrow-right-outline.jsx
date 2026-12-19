import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zriu7gb-d.css';
import '../../css/z/zu8gglbiy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zriu7gb-d"/><path class="zu8gglbiy"/></g>`,
		"fallback": "fmicon:line-arrow-right-outline",
	});
}

export default Component;
