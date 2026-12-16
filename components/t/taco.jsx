import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nlfmqdx1o.css';
import '../../css/k/kinh9fb-x.css';
import '../../css/s/sx5higwlu.css';
import '../../css/b/b9rbnwb8n.css';
import '../../css/h/hhpjg1p4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="nlfmqdx1o wm-shadow"/><path class="kinh9fb-x"/><path class="sx5higwlu"/><path class="b9rbnwb8n"/><path class="hhpjg1p4p"/></g>`,
		"fallback": "withicons-retro:taco",
	});
}

export default Component;
