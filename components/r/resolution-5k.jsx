import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k_280xbgm.css';
import '../../css/d/dyd95htwp.css';
import '../../css/w/wnadpccht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k_280xbgm"/><path class="dyd95htwp"/><path class="wnadpccht"/></g>`,
		"fallback": "iconaut:resolution-5k",
	});
}

export default Component;
