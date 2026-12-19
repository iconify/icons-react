import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t3w3v_kiw.css';
import '../../css/j/j55plsb8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t3w3v_kiw"/><path class="j55plsb8f"/></g>`,
		"fallback": "fmicon:setting-outline",
	});
}

export default Component;
