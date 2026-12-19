import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c7u_39oko.css';
import '../../css/c/cduyxcb0r.css';
import '../../css/a/a9jczcbei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c7u_39oko"/><path class="cduyxcb0r"/><path class="a9jczcbei"/></g>`,
		"fallback": "fmicon:repeate-music-outline",
	});
}

export default Component;
