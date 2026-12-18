import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pq_-zd4kk.css';
import '../../css/i/iwovs3gik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pq_-zd4kk"/><path class="iwovs3gik"/><line x1="12" x2="6.5" y1="16" y2="17.25"/></g>`,
		"fallback": "nodo:sundial",
	});
}

export default Component;
