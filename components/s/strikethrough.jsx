import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l7q414b_c.css';
import '../../css/s/sxlwlmkmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l7q414b_c"/><path class="sxlwlmkmh wm-a"/></g>`,
		"fallback": "withicons:strikethrough",
	});
}

export default Component;
