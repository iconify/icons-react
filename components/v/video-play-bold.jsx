import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jx-yy7bpl.css';
import '../../css/g/gz2mdkb6u.css';
import '../../css/c/ceok48bni.css';
import '../../css/g/g5jkaiaup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jx-yy7bpl"/><path class="gz2mdkb6u"/><path class="ceok48bni"/><path class="g5jkaiaup"/></g>`,
		"fallback": "fmicon:video-play-bold",
	});
}

export default Component;
