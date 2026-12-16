import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t_ns-ipts.css';
import '../../css/m/mk198rbys.css';
import '../../css/b/bnnnmxb-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t_ns-ipts wm-k"/><path class="mk198rbys wm-a"/><path class="bnnnmxb-h wm-k"/></g>`,
		"fallback": "withicons:surfboard",
	});
}

export default Component;
