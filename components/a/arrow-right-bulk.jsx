import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bbjnm4qbd.css';
import '../../css/y/y329_ml9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bbjnm4qbd"/><path class="y329_ml9u"/></g>`,
		"fallback": "fmicon:arrow-right-bulk",
	});
}

export default Component;
