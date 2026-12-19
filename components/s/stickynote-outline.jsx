import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/r/rsel7w1lu.css';
import '../../css/r/rzaemacvo.css';
import '../../css/c/ctokwtgjv.css';
import '../../css/u/uagti6bnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="rsel7w1lu"/><path class="rzaemacvo"/><path class="ctokwtgjv"/><path class="uagti6bnb"/></g>`,
		"fallback": "fmicon:stickynote-outline",
	});
}

export default Component;
