import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a45r-ubcm.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a45r-ubcm"/>`,
		"fallback": "pullo:replace",
	});
}

export default Component;
