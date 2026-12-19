import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lve9hubbw.css';
import '../../css/i/ihwbo4bzg.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/n/n68_7wbtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lve9hubbw"/><path class="ihwbo4bzg"/><path class="p5yhjj79m"/><path class="n68_7wbtp"/></g>`,
		"fallback": "fmicon:textalign-left-bulk",
	});
}

export default Component;
