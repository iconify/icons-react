import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ec9atxbpe.css';
import '../../css/z/z-zkoeuam.css';
import '../../css/u/u10os4xvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ec9atxbpe"/><path class="z-zkoeuam"/><path class="u10os4xvk"/></g>`,
		"fallback": "fmicon:location-add-outline",
	});
}

export default Component;
