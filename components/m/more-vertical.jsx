import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cxjf4bc6z.css';
import '../../css/b/bv5jne_7b.css';
import '../../css/d/d57kqzbic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cxjf4bc6z"/><path class="bv5jne_7b"/><path class="d57kqzbic"/></g>`,
		"fallback": "kineticons:more-vertical",
	});
}

export default Component;
