import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sjzkb6bmb.css';
import '../../css/p/pvamp1boo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="sjzkb6bmb"/><path class="pvamp1boo"/>`,
		"fallback": "pikaicons:troubleshoot-contrast",
	});
}

export default Component;
