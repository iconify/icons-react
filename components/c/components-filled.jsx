import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fbswuhp7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fbswuhp7b"/>`,
		"fallback": "tabler:components-filled",
	});
}

export default Component;
