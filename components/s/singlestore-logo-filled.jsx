import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eyd5ipb8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eyd5ipb8f"/>`,
		"fallback": "kineticons:singlestore-logo-filled",
	});
}

export default Component;
