import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t1w44ex1n.css';
import '../../css/h/hflwysb6i.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t1w44ex1n"/><path class="hflwysb6i"/>`,
		"fallback": "selfhst:mailcheap-dark",
	});
}

export default Component;
