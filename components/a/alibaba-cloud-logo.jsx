import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pj4--h28e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pj4--h28e"/>`,
		"fallback": "kineticons:alibaba-cloud-logo",
	});
}

export default Component;
