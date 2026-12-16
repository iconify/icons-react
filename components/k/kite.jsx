import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fvkl8wrkp.css';
import '../../css/j/jo4zo_b6h.css';
import '../../css/t/tpbj3bcgj.css';
import '../../css/h/h4-fy_bad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fvkl8wrkp wm-k"/><path class="jo4zo_b6h wm-a"/><path class="tpbj3bcgj wm-s"/><path class="h4-fy_bad wm-s"/></g>`,
		"fallback": "withicons:kite",
	});
}

export default Component;
