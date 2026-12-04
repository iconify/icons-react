import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ezhbvfb8c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ezhbvfb8c"/>`,
		"fallback": "selfhst:audicle-light",
	});
}

export default Component;
