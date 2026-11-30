import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fm91-eb_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fm91-eb_p"/>`,
		"fallback": "kineticons:avaloniaui-logo-filled",
	});
}

export default Component;
