import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z1wamvbfm.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z1wamvbfm"/>`,
		"fallback": "selfhst:tronbyt-light",
	});
}

export default Component;
