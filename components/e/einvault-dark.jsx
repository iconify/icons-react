import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uw59hvw7p.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uw59hvw7p"/>`,
		"fallback": "selfhst:einvault-dark",
	});
}

export default Component;
