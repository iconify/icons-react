import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o6a3awbrb.css';
import '../../css/z/zh6gwiunw.css';
import '../../css/f/fy_tjjfgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o6a3awbrb"/><path class="zh6gwiunw"/><path class="fy_tjjfgs"/></g>`,
		"fallback": "fmicon:color-swatch-bold",
	});
}

export default Component;
