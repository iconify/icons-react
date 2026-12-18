import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/quek7ybvd.css';
import '../../css/n/naa3arbyb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="quek7ybvd"/><path class="naa3arbyb"/>`,
		"fallback": "pikaicons:folder-contrast",
	});
}

export default Component;
