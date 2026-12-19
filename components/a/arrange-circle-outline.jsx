import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uqif7xbqk.css';
import '../../css/y/yobm7eb8n.css';
import '../../css/f/fgpdwrvgd.css';
import '../../css/m/mybq3u6kh.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uqif7xbqk"/><path class="yobm7eb8n"/><path class="fgpdwrvgd"/><path class="mybq3u6kh"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:arrange-circle-outline",
	});
}

export default Component;
