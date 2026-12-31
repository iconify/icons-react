import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k98hn4bha.css';
import '../../css/n/n7oxxi4jo.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="k98hn4bha"/><path class="n7oxxi4jo"/>`,
		"fallback": "selfhst:php",
	});
}

export default Component;
