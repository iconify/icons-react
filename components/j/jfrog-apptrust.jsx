import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f5h_-9bos.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f5h_-9bos"/>`,
		"fallback": "selfhst:jfrog-apptrust",
	});
}

export default Component;
