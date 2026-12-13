import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kvk0atbxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kvk0atbxz"/>`,
		"fallback": "meteor-icons:chess-knight",
	});
}

export default Component;
