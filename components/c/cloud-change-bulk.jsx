import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hshlzvbpv.css';
import '../../css/f/f77woibzh.css';
import '../../css/m/m78xlbblh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hshlzvbpv"/><path class="f77woibzh"/><path class="m78xlbblh"/></g>`,
		"fallback": "fmicon:cloud-change-bulk",
	});
}

export default Component;
