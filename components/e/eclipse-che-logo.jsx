import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aoklmhb_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aoklmhb_r"/>`,
		"fallback": "kineticons:eclipse-che-logo",
	});
}

export default Component;
