import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f3rgizv9v.css';
import '../../css/b/beene2b4z.css';
import '../../css/l/lssshmb_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f3rgizv9v"/><path class="beene2b4z"/><path class="lssshmb_x"/></g>`,
		"fallback": "fmicon:gallery-bold",
	});
}

export default Component;
