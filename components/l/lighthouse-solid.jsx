import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qxh7--bdo.css';
import '../../css/q/q2ybuy8un.css';
import '../../css/n/n_ekeduiv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qxh7--bdo wm-k"/><path class="q2ybuy8un wm-k"/><path class="n_ekeduiv wm-s"/></g>`,
		"fallback": "withicons:lighthouse-solid",
	});
}

export default Component;
