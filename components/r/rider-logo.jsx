import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oh79-hbvc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oh79-hbvc"/>`,
		"fallback": "kineticons:rider-logo",
	});
}

export default Component;
