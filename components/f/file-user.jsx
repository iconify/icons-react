import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/uaceltb8t.css';
import '../../css/y/yucci9d-i.css';
import '../../css/i/isubfpb9d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="uaceltb8t"/><path class="yucci9d-i"/><path class="isubfpb9d"/></g>`,
		"fallback": "withicons-bauhaus:file-user",
	});
}

export default Component;
