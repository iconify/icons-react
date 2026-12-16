import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/utw8hlbvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="utw8hlbvw"/>`,
		"fallback": "withicons:fire-extinguisher-gloss",
	});
}

export default Component;
