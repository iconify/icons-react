import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/di4zh8p8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="di4zh8p8i"/>`,
		"fallback": "kineticons:nixos-logo",
	});
}

export default Component;
