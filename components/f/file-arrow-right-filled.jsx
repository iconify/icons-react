import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ie-tx7sym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ie-tx7sym"/>`,
		"fallback": "tabler:file-arrow-right-filled",
	});
}

export default Component;
