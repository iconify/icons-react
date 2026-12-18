import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y-v_4zbuj.css';
import '../../css/p/prfp6_iya.css';
import '../../css/t/ti0lxx7ls.css';
import '../../css/r/ra-69l5gl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="y-v_4zbuj"/><path class="prfp6_iya"/><path class="ti0lxx7ls"/><path class="ra-69l5gl"/></g>`,
		"fallback": "kubai-line:bot-message-square",
	});
}

export default Component;
