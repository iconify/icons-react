import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/y/yndkbgu6z.css';
import '../../css/x/x-k-e2bsf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="yndkbgu6z"/><path class="x-k-e2bsf"/><path class="n1xnc4fyw"/></g>`,
		"fallback": "kineticons:circle-euro-duotone",
	});
}

export default Component;
