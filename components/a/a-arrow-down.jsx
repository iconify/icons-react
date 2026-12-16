import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/k_gbbg1gy.css';
import '../../css/e/e_43sobxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="k_gbbg1gy"/><path class="e_43sobxj"/></g>`,
		"fallback": "withicons-bauhaus:a-arrow-down",
	});
}

export default Component;
