import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f139-1b5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f139-1b5k"/>`,
		"fallback": "tabler:skew-y-filled",
	});
}

export default Component;
