import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sj89vtmtl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sj89vtmtl"/>`,
		"fallback": "kineticons:flathub-logo",
	});
}

export default Component;
