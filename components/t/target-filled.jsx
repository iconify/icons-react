import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mf0lccchu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mf0lccchu"/>`,
		"fallback": "tabler:target-filled",
	});
}

export default Component;
