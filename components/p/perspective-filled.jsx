import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pzn6nsb5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pzn6nsb5z"/>`,
		"fallback": "tabler:perspective-filled",
	});
}

export default Component;
