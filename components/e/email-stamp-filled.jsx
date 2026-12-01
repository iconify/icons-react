import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/af5kfvbsb.css';
import '../../css/z/zndtdfw4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="af5kfvbsb"/><path class="zndtdfw4k"/></g>`,
		"fallback": "tabler:email-stamp-filled",
	});
}

export default Component;
