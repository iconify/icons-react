import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/ch3j9lveu.css';
import '../../css/m/m8cpyybkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ch3j9lveu secondary"/><path class="m8cpyybkg primary"/></g>`,
		"fallback": "iconaut:crop-marks-duotone",
	});
}

export default Component;
