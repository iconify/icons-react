import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z61xopbjh.css';
import '../../css/a/a-5zeacyg.css';
import '../../css/q/q61v61vnc.css';
import '../../css/o/oghd7710c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z61xopbjh"/><path class="a-5zeacyg"/><path class="q61v61vnc"/><path class="oghd7710c"/></g>`,
		"fallback": "fmicon:profile-2user-outline",
	});
}

export default Component;
