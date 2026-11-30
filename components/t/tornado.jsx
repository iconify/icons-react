import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c3_q0jvvu.css';
import '../../css/c/cgkop7b5z.css';
import '../../css/t/thrkcob8r.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c3_q0jvvu"/><path class="cgkop7b5z"/><path class="thrkcob8r"/></g>`,
		"fallback": "kubai-duotone:tornado",
	});
}

export default Component;
