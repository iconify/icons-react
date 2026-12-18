import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y0exo37ad.css';
import '../../css/l/lrjnrqqpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="y0exo37ad"/><path class="lrjnrqqpd"/></g>`,
		"fallback": "nodo:lipstick",
	});
}

export default Component;
