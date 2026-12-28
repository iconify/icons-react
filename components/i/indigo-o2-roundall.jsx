import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cgdf4uk0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cgdf4uk0s"/>`,
		"fallback": "cbi:indigo-o2-roundall",
	});
}

export default Component;
