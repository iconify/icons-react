import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/plth1hj0k.css';
import '../../css/t/t43a4ib3i.css';
import '../../css/z/zybis2bck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="plth1hj0k"/><path class="t43a4ib3i"/><path class="zybis2bck"/></g>`,
		"fallback": "kineticons:stamp",
	});
}

export default Component;
