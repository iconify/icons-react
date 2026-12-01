import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ks5-gh8jv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ks5-gh8jv"/>`,
		"fallback": "iconaut:utility-trailer-solid",
	});
}

export default Component;
