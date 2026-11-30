import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/joogo5b9w.css';
import '../../css/e/e7fjltb5i.css';
import '../../css/y/yazo7scbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="joogo5b9w"/><path class="e7fjltb5i"/><path class="yazo7scbq"/><path class="joogo5b9w"/></g>`,
		"fallback": "kineticons:milestone-duotone",
	});
}

export default Component;
