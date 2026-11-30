import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uejge0m_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uejge0m_n"/>`,
		"fallback": "kineticons:artix-linux-logo-filled",
	});
}

export default Component;
