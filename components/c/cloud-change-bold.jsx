import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hshlzvbpv.css';
import '../../css/d/dvm8o7vlr.css';
import '../../css/z/zopyfyb0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hshlzvbpv"/><path class="dvm8o7vlr"/><path class="zopyfyb0b"/></g>`,
		"fallback": "fmicon:cloud-change-bold",
	});
}

export default Component;
