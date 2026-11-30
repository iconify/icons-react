import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/an2mto7ov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="an2mto7ov"/>`,
		"fallback": "kineticons:clickup-logo-filled",
	});
}

export default Component;
