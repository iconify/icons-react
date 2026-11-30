import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l9n05hbpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l9n05hbpw"/>`,
		"fallback": "kineticons:task-logo-filled",
	});
}

export default Component;
