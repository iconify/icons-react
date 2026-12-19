import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u10os4xvk.css';
import '../../css/y/yrv0kub9n.css';
import '../../css/a/a036yac0p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u10os4xvk"/><path class="yrv0kub9n"/><path class="a036yac0p"/></g>`,
		"fallback": "fmicon:location-cross-outline",
	});
}

export default Component;
