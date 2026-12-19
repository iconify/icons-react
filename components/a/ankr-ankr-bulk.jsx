import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ep6h7o-it.css';
import '../../css/w/w32e81ken.css';
import '../../css/n/ndx7c2baw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ep6h7o-it"/><path class="w32e81ken"/><path class="ndx7c2baw"/></g>`,
		"fallback": "fmicon:ankr-ankr-bulk",
	});
}

export default Component;
