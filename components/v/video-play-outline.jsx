import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/e/ejjjythxd.css';
import '../../css/u/uq5n11bgb.css';
import '../../css/n/nctgrjb7x.css';
import '../../css/g/gh5-cvapx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="ejjjythxd"/><path class="uq5n11bgb"/><path class="nctgrjb7x"/><path class="gh5-cvapx"/></g>`,
		"fallback": "fmicon:video-play-outline",
	});
}

export default Component;
