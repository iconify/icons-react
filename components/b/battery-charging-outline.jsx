import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zxymiqw1x.css';
import '../../css/m/mr8w8dbue.css';
import '../../css/g/gb172vbac.css';
import '../../css/j/jpnpsxbny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zxymiqw1x"/><path class="mr8w8dbue"/><path class="gb172vbac"/><path class="jpnpsxbny"/></g>`,
		"fallback": "fmicon:battery-charging-outline",
	});
}

export default Component;
