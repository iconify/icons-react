import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/flz7bqb7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="flz7bqb7b"/>`,
		"fallback": "tabler:pencil-pin-filled",
	});
}

export default Component;
