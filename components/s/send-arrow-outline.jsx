import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/ghinm_brn.css';
import '../../css/s/s5yplwl1r.css';
import '../../css/o/o9qjlxrbk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ghinm_brn"/><path class="s5yplwl1r"/><path class="o9qjlxrbk"/></g>`,
		"fallback": "fmicon:send-arrow-outline",
	});
}

export default Component;
