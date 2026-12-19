import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jo5mr-bbj.css';
import '../../css/s/su27ssbqx.css';
import '../../css/d/de3_4eqpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jo5mr-bbj"/><path class="su27ssbqx"/><path class="de3_4eqpt"/></g>`,
		"fallback": "fmicon:slider-vertical-2-outline",
	});
}

export default Component;
