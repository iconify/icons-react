import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tbqm4aczc.css';
import '../../css/c/c45dejmnk.css';
import '../../css/l/ly83rrb4v.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tbqm4aczc"/><path class="c45dejmnk"/><path class="ly83rrb4v"/></g>`,
		"fallback": "kubai-duotone:piggy-bank",
	});
}

export default Component;
