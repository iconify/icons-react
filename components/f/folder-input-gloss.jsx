import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qqd8qq7th.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qqd8qq7th"/>`,
		"fallback": "withicons:folder-input-gloss",
	});
}

export default Component;
