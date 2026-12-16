import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/c-jin9bka.css';
import '../../css/r/rvzzxo1ih.css';
import '../../css/v/v_7qbebop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="c-jin9bka"/><path class="rvzzxo1ih"/><path class="v_7qbebop"/></g>`,
		"fallback": "withicons-bauhaus:chart-radar",
	});
}

export default Component;
