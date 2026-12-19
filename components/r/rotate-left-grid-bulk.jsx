import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yzkpdkbel.css';
import '../../css/f/f8_ncznuc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yzkpdkbel"/><path class="f8_ncznuc"/></g>`,
		"fallback": "fmicon:rotate-left-grid-bulk",
	});
}

export default Component;
