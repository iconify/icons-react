import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/u24g0ac_g.css';
import '../../css/s/sgaqqtkls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="u24g0ac_g"/><path class="sgaqqtkls"/></g>`,
		"fallback": "withicons-bauhaus:rugby",
	});
}

export default Component;
