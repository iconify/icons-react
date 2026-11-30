import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zpzcqdqhp.css';
import '../../css/h/h0olanbwb.css';
import '../../css/v/vy2fgy-hu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zpzcqdqhp"/><path class="h0olanbwb"/><path class="vy2fgy-hu"/></g>`,
		"fallback": "kineticons:share",
	});
}

export default Component;
