import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5l_mtbfi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5l_mtbfi"/>`,
		"fallback": "kineticons:scalar-logo-filled",
	});
}

export default Component;
