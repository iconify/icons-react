import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/c/cyn6e0b4h.css';
import '../../css/k/kshugnb0t.css';
import '../../css/q/q7j0vmh9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="cyn6e0b4h"/><path class="kshugnb0t"/><path class="q7j0vmh9z"/></g>`,
		"fallback": "biskit:info-square",
	});
}

export default Component;
