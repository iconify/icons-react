import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/agbr7hzvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="agbr7hzvk"/>`,
		"fallback": "kineticons:javascript-logo-filled",
	});
}

export default Component;
