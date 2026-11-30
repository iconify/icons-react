import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j003cdsmk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j003cdsmk"/>`,
		"fallback": "kineticons:alacritty-logo",
	});
}

export default Component;
