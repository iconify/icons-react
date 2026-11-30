import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d4bfzxekb.css';
import '../../css/l/lhn1_rb9w.css';
import '../../css/o/o1hmddckz.css';
import '../../css/u/u9f4z2bgf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d4bfzxekb"/><path class="lhn1_rb9w"/><path class="o1hmddckz"/><path class="u9f4z2bgf"/></g>`,
		"fallback": "kineticons:flame-kindling-filled",
	});
}

export default Component;
