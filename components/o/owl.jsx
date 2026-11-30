import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vctdosrsj.css';
import '../../css/x/xvuzlwbdx.css';
import '../../css/f/f91m4bcxy.css';
import '../../css/y/ydsh4-06k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vctdosrsj"/><path class="xvuzlwbdx"/><path class="f91m4bcxy"/><path class="ydsh4-06k"/></g>`,
		"fallback": "kubai-line:owl",
	});
}

export default Component;
