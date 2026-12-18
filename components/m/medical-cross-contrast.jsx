import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yu6yf050v.css';
import '../../css/g/gvng5y68v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yu6yf050v"/><path class="gvng5y68v"/>`,
		"fallback": "pikaicons:medical-cross-contrast",
	});
}

export default Component;
