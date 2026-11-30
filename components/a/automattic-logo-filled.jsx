import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/izhln2b9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="izhln2b9t"/>`,
		"fallback": "kineticons:automattic-logo-filled",
	});
}

export default Component;
