import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c--tb7b-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c--tb7b-m"/>`,
		"fallback": "kineticons:heroui-logo-filled",
	});
}

export default Component;
