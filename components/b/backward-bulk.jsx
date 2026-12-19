import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p96jjywnv.css';
import '../../css/o/oatxzabrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p96jjywnv"/><path class="oatxzabrx"/></g>`,
		"fallback": "fmicon:backward-bulk",
	});
}

export default Component;
