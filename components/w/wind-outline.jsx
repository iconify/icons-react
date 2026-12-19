import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hmq7x9bdo.css';
import '../../css/x/x01k6w01p.css';
import '../../css/d/dnfjs2r1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hmq7x9bdo"/><path class="x01k6w01p"/><path class="dnfjs2r1m"/></g>`,
		"fallback": "fmicon:wind-outline",
	});
}

export default Component;
