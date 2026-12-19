import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/bc-2s-7ww.css';
import '../../css/s/syk4kmbvp.css';
import '../../css/y/ysurp72do.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="bc-2s-7ww"/><path class="syk4kmbvp"/></g><path class="ysurp72do"/></g>`,
		"fallback": "fmicon:arrow-right-2-duotone",
	});
}

export default Component;
