import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bubm2kbsi.css';
import '../../css/x/x9_3xl6qn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bubm2kbsi secondary"/><path class="primary x9_3xl6qn"/></g>`,
		"fallback": "iconaut:voice-translate-duotone",
	});
}

export default Component;
