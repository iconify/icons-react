import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/df41oibqe.css';
import '../../css/a/amb_lbb-z.css';
import '../../css/z/z96idxqwn.css';
import '../../css/q/qa8a_z-yj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="df41oibqe"/><path class="amb_lbb-z"/><path class="z96idxqwn"/><path class="qa8a_z-yj"/></g>`,
		"fallback": "fmicon:save-remove-outline",
	});
}

export default Component;
