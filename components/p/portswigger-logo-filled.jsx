import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pv94g48di.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pv94g48di"/>`,
		"fallback": "kineticons:portswigger-logo-filled",
	});
}

export default Component;
