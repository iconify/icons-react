import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bv_oanbqk.css';
import '../../css/i/i40pn3f8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bv_oanbqk"/><path class="i40pn3f8h"/></g>`,
		"fallback": "kineticons:star-duotone",
	});
}

export default Component;
