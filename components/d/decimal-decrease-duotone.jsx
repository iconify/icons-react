import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/siex35bjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary siex35bjd"/>`,
		"fallback": "iconaut:decimal-decrease-duotone",
	});
}

export default Component;
