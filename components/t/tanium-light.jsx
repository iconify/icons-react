import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a822n0b9c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a822n0b9c"/>`,
		"fallback": "selfhst:tanium-light",
	});
}

export default Component;
