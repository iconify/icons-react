import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/k_5n-rbzu.css';
import '../../css/u/uctsv_j5m.css';
import '../../css/e/eu2toi5nz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="k_5n-rbzu"/><path class="uctsv_j5m"/><path class="eu2toi5nz"/></g>`,
		"fallback": "withicons-bauhaus:chart-bubble",
	});
}

export default Component;
