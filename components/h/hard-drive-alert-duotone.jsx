import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gugjafbap.css';
import '../../css/g/ghj0u2h6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gugjafbap secondary"/><path class="ghj0u2h6h primary"/></g>`,
		"fallback": "iconaut:hard-drive-alert-duotone",
	});
}

export default Component;
