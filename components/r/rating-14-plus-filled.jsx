import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r5fgpsbja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r5fgpsbja"/>`,
		"fallback": "tabler:rating-14-plus-filled",
	});
}

export default Component;
