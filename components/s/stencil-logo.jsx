import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pwag4-ebn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pwag4-ebn"/>`,
		"fallback": "kineticons:stencil-logo",
	});
}

export default Component;
