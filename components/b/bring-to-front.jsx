import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/e13wn-b0j.css';
import '../../css/h/hra5p25jr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="e13wn-b0j"/><path class="hra5p25jr"/></g>`,
		"fallback": "withicons-bauhaus:bring-to-front",
	});
}

export default Component;
