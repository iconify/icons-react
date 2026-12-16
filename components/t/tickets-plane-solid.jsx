import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/a/aiptytb7c.css';
import '../../css/c/c3h20ccbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="aiptytb7c"/><path class="c3h20ccbc wm-s"/></g>`,
		"fallback": "withicons:tickets-plane-solid",
	});
}

export default Component;
