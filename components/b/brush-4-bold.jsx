import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jrx2_4b2i.css';
import '../../css/m/m48k03b7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jrx2_4b2i"/><path class="m48k03b7a"/></g>`,
		"fallback": "fmicon:brush-4-bold",
	});
}

export default Component;
