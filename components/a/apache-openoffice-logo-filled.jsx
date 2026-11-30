import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s0f2l0x9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s0f2l0x9b"/>`,
		"fallback": "kineticons:apache-openoffice-logo-filled",
	});
}

export default Component;
