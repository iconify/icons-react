import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kzq5_hbbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kzq5_hbbv"/>`,
		"fallback": "kineticons:docsify-logo",
	});
}

export default Component;
