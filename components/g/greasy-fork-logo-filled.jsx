import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ltgus9bmx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ltgus9bmx"/>`,
		"fallback": "kineticons:greasy-fork-logo-filled",
	});
}

export default Component;
