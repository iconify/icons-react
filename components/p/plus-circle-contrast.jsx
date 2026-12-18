import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k2teu42yf.css';
import '../../css/z/zerf2wbsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k2teu42yf"/><path class="zerf2wbsl"/>`,
		"fallback": "pikaicons:plus-circle-contrast",
	});
}

export default Component;
