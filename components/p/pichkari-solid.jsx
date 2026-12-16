import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gzlob5-6v.css';
import '../../css/k/k53sl4b_g.css';
import '../../css/d/d5-cknl2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gzlob5-6v wm-k"/><path class="k53sl4b_g wm-k"/><path class="d5-cknl2s wm-s"/></g>`,
		"fallback": "withicons:pichkari-solid",
	});
}

export default Component;
