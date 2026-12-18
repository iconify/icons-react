import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bdxxk7pjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bdxxk7pjc"/>`,
		"fallback": "nodo:arrow-big-left",
	});
}

export default Component;
