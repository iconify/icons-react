import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hy-rs06pr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hy-rs06pr"/>`,
		"fallback": "tabler:road-sign-filled",
	});
}

export default Component;
