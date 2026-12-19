import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ai91p-bch.css';
import '../../css/o/o3qdsdb0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ai91p-bch"/><path class="o3qdsdb0h"/></g>`,
		"fallback": "fmicon:tether-usdt-bulk",
	});
}

export default Component;
