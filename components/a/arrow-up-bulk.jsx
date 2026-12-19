import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o5j5pfb3t.css';
import '../../css/i/iyplvcb6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o5j5pfb3t"/><path class="iyplvcb6r"/></g>`,
		"fallback": "fmicon:arrow-up-bulk",
	});
}

export default Component;
