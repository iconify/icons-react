import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/fd56kq1wq.css';
import '../../css/b/b7u7w2rsf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="fd56kq1wq wm-k"/><path class="b7u7w2rsf wm-a"/></g>`,
		"fallback": "withicons-bauhaus:hockey",
	});
}

export default Component;
