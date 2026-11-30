import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/s/s2g4w6bpr.css';
import '../../css/v/v0v-vrbel.css';
import '../../css/h/h9ytezb8o.css';
import '../../css/v/vskqe6bqc.css';
import '../../css/n/nwuwbqbtc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="s2g4w6bpr"/><path class="v0v-vrbel"/><path class="h9ytezb8o"/><path class="vskqe6bqc"/><path class="nwuwbqbtc"/><path class="n1xnc4fyw"/></g>`,
		"fallback": "kineticons:angry-duotone",
	});
}

export default Component;
