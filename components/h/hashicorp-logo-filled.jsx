import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mmw1rxbta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mmw1rxbta"/>`,
		"fallback": "kineticons:hashicorp-logo-filled",
	});
}

export default Component;
