import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cp7qub0oa.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cp7qub0oa"/>`,
		"fallback": "pullo:heart-slash-light",
	});
}

export default Component;
