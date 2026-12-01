import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ulc__3o5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ulc__3o5b"/>`,
		"fallback": "tabler:mood-look-right-filled",
	});
}

export default Component;
