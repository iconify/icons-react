import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ibd7mbc7b.css';
import '../../css/i/igyc6ebsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ibd7mbc7b"/><path class="igyc6ebsr"/></g>`,
		"fallback": "fmicon:heart-search-bulk",
	});
}

export default Component;
