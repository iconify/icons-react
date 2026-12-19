import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/spckrokos.css';
import '../../css/l/lzuon-o-q.css';
import '../../css/f/fzuq9rbnr.css';
import '../../css/h/hspdd90sk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="spckrokos"/><path class="lzuon-o-q"/><path class="fzuq9rbnr"/><path class="hspdd90sk"/></g>`,
		"fallback": "fmicon:book-2-bulk",
	});
}

export default Component;
