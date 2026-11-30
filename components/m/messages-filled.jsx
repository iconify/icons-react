import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ybtk1mxab.css';
import '../../css/v/vm4_2sb9v.css';
import '../../css/x/xj9t5hb2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ybtk1mxab"/><path class="vm4_2sb9v"/><path class="xj9t5hb2n"/></g>`,
		"fallback": "kineticons:messages-filled",
	});
}

export default Component;
