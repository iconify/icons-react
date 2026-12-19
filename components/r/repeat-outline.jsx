import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/faa7qjbxg.css';
import '../../css/z/z20hnhknd.css';
import '../../css/g/g9ybzdb-j.css';
import '../../css/i/i59g3gnzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="faa7qjbxg"/><path class="z20hnhknd"/><path class="g9ybzdb-j"/><path class="i59g3gnzy"/></g>`,
		"fallback": "fmicon:repeat-outline",
	});
}

export default Component;
