import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hoasno4it.css';
import '../../css/v/v6ma8y84x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hoasno4it"/><path class="v6ma8y84x"/></g>`,
		"fallback": "fmicon:grid-9-bold",
	});
}

export default Component;
