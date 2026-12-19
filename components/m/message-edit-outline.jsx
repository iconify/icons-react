import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wx_pnib3k.css';
import '../../css/e/eul735bfe.css';
import '../../css/m/mrm01dj9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wx_pnib3k"/><path class="eul735bfe"/><path class="mrm01dj9s"/></g>`,
		"fallback": "fmicon:message-edit-outline",
	});
}

export default Component;
