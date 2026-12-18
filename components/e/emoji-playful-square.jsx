import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/c/cq9mz-bks.css';
import '../../css/r/rnicqnb-z.css';
import '../../css/q/q2736-bcn.css';
import '../../css/q/q7j0vmh9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="cq9mz-bks"/><path class="rnicqnb-z"/><path class="q2736-bcn"/><path class="q7j0vmh9z"/></g>`,
		"fallback": "biskit:emoji-playful-square",
	});
}

export default Component;
