import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jo1i-vb5s.css';
import '../../css/f/fmf6yybho.css';
import '../../css/l/lw97ktbqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jo1i-vb5s"/><path class="fmf6yybho"/><path class="lw97ktbqf"/></g>`,
		"fallback": "fmicon:crop-bold",
	});
}

export default Component;
