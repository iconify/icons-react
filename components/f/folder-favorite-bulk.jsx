import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lcdcj9s9f.css';
import '../../css/z/zo-dflf9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lcdcj9s9f"/><path class="zo-dflf9w"/></g>`,
		"fallback": "fmicon:folder-favorite-bulk",
	});
}

export default Component;
