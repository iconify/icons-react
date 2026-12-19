import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u2ytl-brp.css';
import '../../css/t/tpg3yjb5n.css';
import '../../css/w/wcom18j_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u2ytl-brp"/><path class="tpg3yjb5n"/><path class="wcom18j_x"/></g>`,
		"fallback": "fmicon:message-edit-bulk",
	});
}

export default Component;
