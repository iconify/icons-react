import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/itc_svbdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="itc_svbdr"/>`,
		"fallback": "kineticons:artix-linux-logo",
	});
}

export default Component;
