import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x5uq_cbpl.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x5uq_cbpl"/>`,
		"fallback": "selfhst:quackback-light",
	});
}

export default Component;
