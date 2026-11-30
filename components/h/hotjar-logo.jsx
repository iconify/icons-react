import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vsqv0jopo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vsqv0jopo"/>`,
		"fallback": "kineticons:hotjar-logo",
	});
}

export default Component;
