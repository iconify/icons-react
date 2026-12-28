import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xae4axbfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xae4axbfh"/>`,
		"fallback": "vadivam:chess-rook",
	});
}

export default Component;
