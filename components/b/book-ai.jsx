import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lq6s75boi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lq6s75boi"/>`,
		"fallback": "tabler:book-ai",
	});
}

export default Component;
