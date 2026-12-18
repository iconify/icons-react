import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uuxfswb-r.css';
import '../../css/a/ag506xbpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="uuxfswb-r"/><line x1="6.75" x2="6.75" y1="13.5" y2="18"/><line x1="10.25" x2="10.25" y1="13.5" y2="18"/><line x1="13.75" x2="13.75" y1="13.5" y2="18"/><line x1="17.25" x2="17.25" y1="13.5" y2="18"/><path class="ag506xbpg"/><line x1="12" x2="12" y1="6.5" y2="3"/></g>`,
		"fallback": "nodo:shipping-container",
	});
}

export default Component;
