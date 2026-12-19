import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j55plsb8f.css';
import '../../css/i/i5v9xlb3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j55plsb8f"/><path class="i5v9xlb3z"/></g>`,
		"fallback": "fmicon:setting-2-outline",
	});
}

export default Component;
