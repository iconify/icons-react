import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ux-lr511k.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ux-lr511k"/>`,
		"fallback": "selfhst:myanonamouse-light",
	});
}

export default Component;
