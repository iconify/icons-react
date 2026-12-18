import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oz58uoblv.css';
import '../../css/b/bndqk3xiy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oz58uoblv"/><path class="bndqk3xiy"/>`,
		"fallback": "pikaicons:notification-bell-on-contrast",
	});
}

export default Component;
