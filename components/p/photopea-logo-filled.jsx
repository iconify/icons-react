import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ymi6jwb9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ymi6jwb9m"/>`,
		"fallback": "kineticons:photopea-logo-filled",
	});
}

export default Component;
