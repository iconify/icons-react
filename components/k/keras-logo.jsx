import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iu0wf45gu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iu0wf45gu"/>`,
		"fallback": "kineticons:keras-logo",
	});
}

export default Component;
