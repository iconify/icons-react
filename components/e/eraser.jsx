import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tsgxu1b4y.css';
import '../../css/x/xbd0g1shf.css';
import '../../css/j/jgwjrgqxv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tsgxu1b4y"><path class="xbd0g1shf"/><path class="jgwjrgqxv"/></g>`,
		"fallback": "biskit:eraser",
	});
}

export default Component;
