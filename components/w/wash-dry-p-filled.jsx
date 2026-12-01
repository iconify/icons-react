import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lg5x0gbnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lg5x0gbnf"/>`,
		"fallback": "tabler:wash-dry-p-filled",
	});
}

export default Component;
