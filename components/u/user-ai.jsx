import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cv-x8bp5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cv-x8bp5h"/>`,
		"fallback": "tabler:user-ai",
	});
}

export default Component;
