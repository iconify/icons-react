import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/flzxa6b0l.css';
import '../../css/r/r1jx2bbml.css';
import '../../css/o/oypg0dbiv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="flzxa6b0l"/><path class="r1jx2bbml"/><path class="oypg0dbiv"/></g>`,
		"fallback": "withicons-bauhaus:contact-round",
	});
}

export default Component;
