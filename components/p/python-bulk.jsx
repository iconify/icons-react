import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i8335ixsh.css';
import '../../css/n/n4ahnxx2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i8335ixsh"/><path class="n4ahnxx2z"/></g>`,
		"fallback": "fmicon:python-bulk",
	});
}

export default Component;
