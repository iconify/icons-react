import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/elz4_e-rf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="elz4_e-rf"/>`,
		"fallback": "kineticons:jsdelivr-logo-filled",
	});
}

export default Component;
