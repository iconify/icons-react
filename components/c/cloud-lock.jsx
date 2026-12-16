import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xy7dgl14j.css';
import '../../css/b/bf5y38ros.css';
import '../../css/l/lchb45x6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-k xy7dgl14j"/><path class="bf5y38ros wm-s"/><path class="lchb45x6d"/></g>`,
		"fallback": "withicons-bauhaus:cloud-lock",
	});
}

export default Component;
