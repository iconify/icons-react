import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/woozvgxvp.css';
import '../../css/l/lcdcj9s9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="woozvgxvp"/><path class="lcdcj9s9f"/></g>`,
		"fallback": "fmicon:folder-bulk",
	});
}

export default Component;
