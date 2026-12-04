import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m4_rs5bmq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m4_rs5bmq"/>`,
		"fallback": "selfhst:sitewatcher-light",
	});
}

export default Component;
