import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i3arp2bct.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i3arp2bct"/>`,
		"fallback": "devicon-plain:lean4-wordmark",
	});
}

export default Component;
