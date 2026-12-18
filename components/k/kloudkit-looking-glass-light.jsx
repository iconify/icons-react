import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9iyynryw.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y9iyynryw"/>`,
		"fallback": "selfhst:kloudkit-looking-glass-light",
	});
}

export default Component;
