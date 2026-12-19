import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qwq6f0xiz.css';
import '../../css/w/wneovebiw.css';
import '../../css/d/d-ow66bpy.css';
import '../../css/u/uzpwp6bvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qwq6f0xiz"/><path class="wneovebiw"/><path class="d-ow66bpy"/><path class="uzpwp6bvn"/></g>`,
		"fallback": "fmicon:lamp-slash-outline",
	});
}

export default Component;
