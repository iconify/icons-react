import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cmgz3j4ee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cmgz3j4ee"/>`,
		"fallback": "kineticons:html5-logo",
	});
}

export default Component;
