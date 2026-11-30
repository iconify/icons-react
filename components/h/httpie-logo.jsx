import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m379dj6xf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m379dj6xf"/>`,
		"fallback": "kineticons:httpie-logo",
	});
}

export default Component;
