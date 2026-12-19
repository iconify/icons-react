import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d6y8hmb8k.css';
import '../../css/e/enqswkb7u.css';
import '../../css/p/p76376o9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d6y8hmb8k"/><path class="enqswkb7u"/><path class="p76376o9q"/></g>`,
		"fallback": "fmicon:user-tag-bulk",
	});
}

export default Component;
