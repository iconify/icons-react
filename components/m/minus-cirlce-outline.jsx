import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/avc-8n3al.css';
import '../../css/z/z6vsw_b9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="avc-8n3al"/><path class="z6vsw_b9b"/></g>`,
		"fallback": "fmicon:minus-cirlce-outline",
	});
}

export default Component;
