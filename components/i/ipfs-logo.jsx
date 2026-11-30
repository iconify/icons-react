import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/np5oo6bvi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="np5oo6bvi"/>`,
		"fallback": "kineticons:ipfs-logo",
	});
}

export default Component;
