import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dgbsbr1kl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dgbsbr1kl"/>`,
		"fallback": "kineticons:elastic-cloud-logo",
	});
}

export default Component;
