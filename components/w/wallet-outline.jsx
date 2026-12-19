import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/ni5y33lsp.css';
import '../../css/a/a7-xnbbew.css';
import '../../css/l/l7gfy4baa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ni5y33lsp"/><path class="a7-xnbbew"/><path class="l7gfy4baa"/></g>`,
		"fallback": "fmicon:wallet-outline",
	});
}

export default Component;
