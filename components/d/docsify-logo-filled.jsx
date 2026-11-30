import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bje0n9baq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bje0n9baq"/>`,
		"fallback": "kineticons:docsify-logo-filled",
	});
}

export default Component;
