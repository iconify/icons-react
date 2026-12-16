import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wj4qozpfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wj4qozpfg"/>`,
		"fallback": "withicons:folder-heart-gloss",
	});
}

export default Component;
