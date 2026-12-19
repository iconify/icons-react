import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ljtrztbdy.css';
import '../../css/y/y3lsp6big.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ljtrztbdy"/><path class="y3lsp6big"/></g>`,
		"fallback": "fmicon:message-2-outline",
	});
}

export default Component;
