import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w35yin4ty.css';
import '../../css/p/pd_fnxbgz.css';
import '../../css/p/p7i_7-gxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w35yin4ty"/><path class="pd_fnxbgz"/><path class="p7i_7-gxh"/></g>`,
		"fallback": "fmicon:vuesax-company-logos-outline",
	});
}

export default Component;
