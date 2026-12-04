import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n65-06b7r.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n65-06b7r"/>`,
		"fallback": "devicon:livekit-wordmark",
	});
}

export default Component;
