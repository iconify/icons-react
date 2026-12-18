import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7f82tvmd.css';
import '../../css/k/kkbjp66xy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k7f82tvmd"/><line x1="12" x2="12" y1="6" y2="18"/><path class="kkbjp66xy"/><line x1="10" x2="14" y1="12" y2="12"/></g>`,
		"fallback": "nodo:text-cursor",
	});
}

export default Component;
