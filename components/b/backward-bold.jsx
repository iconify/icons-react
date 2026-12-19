import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wtv61e_1u.css';
import '../../css/o/oatxzabrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wtv61e_1u"/><path class="oatxzabrx"/></g>`,
		"fallback": "fmicon:backward-bold",
	});
}

export default Component;
