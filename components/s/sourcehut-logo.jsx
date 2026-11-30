import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xt1-ktbuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xt1-ktbuu"/>`,
		"fallback": "kineticons:sourcehut-logo",
	});
}

export default Component;
