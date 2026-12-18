import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x57pe4b5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x57pe4b5w"/><line x1="5" x2="5" y1="13.5" y2="19.5"/><line x1="19" x2="19" y1="13.5" y2="19.5"/></g>`,
		"fallback": "nodo:half-pipe",
	});
}

export default Component;
