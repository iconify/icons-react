import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/q/qe8evbb8f.css';
import '../../css/y/yvsqmkb4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="qe8evbb8f"/><path class="wm-a yvsqmkb4r"/></g>`,
		"fallback": "withicons:folder-output-solid",
	});
}

export default Component;
