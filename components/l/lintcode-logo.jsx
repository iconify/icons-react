import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nhg3twvld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nhg3twvld"/>`,
		"fallback": "kineticons:lintcode-logo",
	});
}

export default Component;
