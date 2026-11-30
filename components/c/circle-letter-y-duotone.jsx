import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/o/o0c_axb_w.css';
import '../../css/v/v0y09obth.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="o0c_axb_w"/><path class="v0y09obth"/><path class="n1xnc4fyw"/></g>`,
		"fallback": "kineticons:circle-letter-y-duotone",
	});
}

export default Component;
