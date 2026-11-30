import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a1edybchg.css';
import '../../css/f/f0a5vrb4b.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="a1edybchg"/><path transform="translate(-.664 -.664)scale(1.083)" class="f0a5vrb4b"/></g>`,
		"fallback": "kubai-duotone:shovel",
	});
}

export default Component;
