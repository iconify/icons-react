import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s-2kckq8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s-2kckq8t"/>`,
		"fallback": "withicons:rotate-3d-gloss",
	});
}

export default Component;
