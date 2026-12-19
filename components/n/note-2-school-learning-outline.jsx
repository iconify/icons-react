import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/icb4leb1z.css';
import '../../css/u/un4jcyytc.css';
import '../../css/r/r0sxcbb7o.css';
import '../../css/m/m2mpwg9wv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="icb4leb1z"/><path class="un4jcyytc"/><path class="r0sxcbb7o"/><path class="m2mpwg9wv"/></g>`,
		"fallback": "fmicon:note-2-school-learning-outline",
	});
}

export default Component;
