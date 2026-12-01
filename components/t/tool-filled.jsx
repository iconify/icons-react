import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hd5k8tzkd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hd5k8tzkd"/>`,
		"fallback": "tabler:tool-filled",
	});
}

export default Component;
