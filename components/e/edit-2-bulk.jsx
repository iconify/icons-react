import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v-1uzebju.css';
import '../../css/l/lxmcq5bql.css';
import '../../css/i/i8c5o93fr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v-1uzebju"/><path class="lxmcq5bql"/><path class="i8c5o93fr"/></g>`,
		"fallback": "fmicon:edit-2-bulk",
	});
}

export default Component;
