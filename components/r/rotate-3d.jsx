import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/p-6-sbbsb.css';
import '../../css/k/khvq1v9oz.css';
import '../../css/h/h6kjsljez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="p-6-sbbsb wm-k"/><path class="khvq1v9oz wm-a"/><path class="h6kjsljez"/></g>`,
		"fallback": "withicons-bauhaus:rotate-3d",
	});
}

export default Component;
