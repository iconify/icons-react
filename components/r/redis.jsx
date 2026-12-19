import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cb6mmz86z.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cb6mmz86z"/>`,
		"fallback": "selfhst:redis",
	});
}

export default Component;
