import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f09-h-bcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f09-h-bcj"/>`,
		"fallback": "tabler:highlight-filled",
	});
}

export default Component;
