import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ug6f3ibsj.css';
import '../../css/m/m7axm89-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ug6f3ibsj"/><path class="m7axm89-t"/></g>`,
		"fallback": "kineticons:spool",
	});
}

export default Component;
