import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eyzh3pbrn.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eyzh3pbrn"/>`,
		"fallback": "selfhst:atlas-ourplace-dark",
	});
}

export default Component;
