import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mhwllfv8b.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mhwllfv8b"/>`,
		"fallback": "selfhst:navex-light",
	});
}

export default Component;
