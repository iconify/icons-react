import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tysgtn9_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tysgtn9_q"/>`,
		"fallback": "kineticons:hugo-logo",
	});
}

export default Component;
