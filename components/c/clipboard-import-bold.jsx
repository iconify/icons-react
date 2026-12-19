import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q01io_0oy.css';
import '../../css/a/anyi3rh4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q01io_0oy"/><path class="anyi3rh4n"/></g>`,
		"fallback": "fmicon:clipboard-import-bold",
	});
}

export default Component;
