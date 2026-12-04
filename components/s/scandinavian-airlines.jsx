import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yu_2m13ko.css';

const viewBox = {"width":114,"height":40};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ungdsp5 yu_2m13ko"/>`,
		"fallback": "thesvg-color:scandinavian-airlines",
	});
}

export default Component;
