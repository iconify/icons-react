import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/vml7w0b5c.css';
import '../../css/c/clm82nbfd.css';
import '../../css/n/nk6tfvb9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="vml7w0b5c wm-shadow"/><path class="clm82nbfd"/><path class="nk6tfvb9f"/></g>`,
		"fallback": "withicons-retro:sun-snow",
	});
}

export default Component;
