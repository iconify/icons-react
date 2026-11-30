import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uyz4i449w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uyz4i449w"/>`,
		"fallback": "kineticons:terraform-logo",
	});
}

export default Component;
