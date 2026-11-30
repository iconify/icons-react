import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qm6x1uaor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qm6x1uaor"/>`,
		"fallback": "kineticons:flyway-logo-filled",
	});
}

export default Component;
