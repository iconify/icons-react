import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bgvu18giz.css';
import '../../css/v/v-z_myb0r.css';
import '../../css/m/m-ew2bbed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="bgvu18giz"/><path class="v-z_myb0r"/><path class="m-ew2bbed"/></g>`,
		"fallback": "withicons-bauhaus:smartphone-lock",
	});
}

export default Component;
