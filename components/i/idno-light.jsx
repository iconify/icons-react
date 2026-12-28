import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z2w5ae64m.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z2w5ae64m"/>`,
		"fallback": "selfhst:idno-light",
	});
}

export default Component;
