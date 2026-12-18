import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/szxihzbaa.css';
import '../../css/e/edecxfb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="szxihzbaa"/><path class="edecxfb1b"/>`,
		"fallback": "pikaicons:cloud-contrast",
	});
}

export default Component;
