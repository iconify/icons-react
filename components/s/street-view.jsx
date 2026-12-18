import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5g6cpb9d.css';
import '../../css/b/by-jsacqk.css';
import '../../css/w/w7d-w7bwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="b5g6cpb9d"/><path class="by-jsacqk"/><path class="w7d-w7bwc"/></g>`,
		"fallback": "nodo:street-view",
	});
}

export default Component;
