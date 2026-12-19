import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n5d37kbdj.css';
import '../../css/j/j2-wm0boz.css';
import '../../css/q/qyoxgp_qz.css';
import '../../css/n/n4_05_bjm.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n5d37kbdj"/><path class="j2-wm0boz"/><path class="qyoxgp_qz"/><path class="n4_05_bjm"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:illustrator-outline",
	});
}

export default Component;
