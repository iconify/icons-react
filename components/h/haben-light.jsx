import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sk1if_b4c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sk1if_b4c"/>`,
		"fallback": "selfhst:haben-light",
	});
}

export default Component;
