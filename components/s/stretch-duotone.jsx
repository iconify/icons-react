import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kpkdgeezx.css';
import '../../css/b/bzrru1t9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kpkdgeezx"/><path class="bzrru1t9n"/><path class="kpkdgeezx"/><path class="bzrru1t9n"/></g>`,
		"fallback": "kineticons:stretch-duotone",
	});
}

export default Component;
