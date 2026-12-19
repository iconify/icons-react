import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l6hqaobwx.css';
import '../../css/u/u10os4xvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l6hqaobwx"/><path class="u10os4xvk"/></g>`,
		"fallback": "fmicon:location-outline",
	});
}

export default Component;
