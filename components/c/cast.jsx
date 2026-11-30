import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bqo53t6to.css';
import '../../css/k/kgtwcwb1e.css';
import '../../css/u/u8xv-lbay.css';
import '../../css/j/j-fxe5y4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bqo53t6to"/><path class="kgtwcwb1e"/><path class="u8xv-lbay"/><path class="j-fxe5y4f"/></g>`,
		"fallback": "kineticons:cast",
	});
}

export default Component;
