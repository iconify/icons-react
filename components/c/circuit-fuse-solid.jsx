import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mdg7ln_sy.css';
import '../../css/o/ohzj9nvwb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mdg7ln_sy"/><path class="ohzj9nvwb"/></g>`,
		"fallback": "iconaut:circuit-fuse-solid",
	});
}

export default Component;
