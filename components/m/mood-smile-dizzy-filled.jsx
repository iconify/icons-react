import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/icpm_qbkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="icpm_qbkf"/>`,
		"fallback": "tabler:mood-smile-dizzy-filled",
	});
}

export default Component;
