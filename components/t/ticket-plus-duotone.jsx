import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nl_ai7b3v.css';
import '../../css/x/x1_r36phd.css';
import '../../css/l/l517yxbln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nl_ai7b3v"/><path class="nl_ai7b3v"/><path class="x1_r36phd"/><path class="l517yxbln"/></g>`,
		"fallback": "kineticons:ticket-plus-duotone",
	});
}

export default Component;
