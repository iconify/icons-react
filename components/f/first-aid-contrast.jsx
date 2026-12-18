import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h-f1i3fzp.css';
import '../../css/u/uy8i-x-yx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h-f1i3fzp"/><path class="uy8i-x-yx"/>`,
		"fallback": "pikaicons:first-aid-contrast",
	});
}

export default Component;
