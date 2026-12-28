import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r22dll1oz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r22dll1oz"/>`,
		"fallback": "vadivam:book-exclamation-point",
	});
}

export default Component;
