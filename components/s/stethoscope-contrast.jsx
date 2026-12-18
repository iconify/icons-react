import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d83gk1bbf.css';
import '../../css/w/w5dhffrht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d83gk1bbf"/><path class="w5dhffrht"/>`,
		"fallback": "pikaicons:stethoscope-contrast",
	});
}

export default Component;
