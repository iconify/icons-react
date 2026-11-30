import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d9c87xb3w.css';
import '../../css/n/n4jvdkgos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d9c87xb3w"/><path class="n4jvdkgos"/><path class="d9c87xb3w"/></g>`,
		"fallback": "kineticons:banana-duotone",
	});
}

export default Component;
