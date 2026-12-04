import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ny94hfbsg.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ny94hfbsg"/>`,
		"fallback": "selfhst:mstream-dark",
	});
}

export default Component;
