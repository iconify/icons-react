import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t4lot-99g.css';
import '../../css/m/mcts1hprl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary t4lot-99g"/><path class="mcts1hprl primary"/></g>`,
		"fallback": "iconaut:eighth-note-plus-duotone",
	});
}

export default Component;
