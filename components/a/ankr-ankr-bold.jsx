import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vi_ar3boh.css';
import '../../css/w/w32e81ken.css';
import '../../css/k/ktv50kb0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vi_ar3boh"/><path class="w32e81ken"/><path class="ktv50kb0y"/></g>`,
		"fallback": "fmicon:ankr-ankr-bold",
	});
}

export default Component;
