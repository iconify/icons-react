import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m-uuksb5b.css';
import '../../css/u/ud73-wbfy.css';

const viewBox = {"width":720,"height":720};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m-uuksb5b"/><path class="cls-1 ud73-wbfy"/>`,
		"fallback": "thesvg-color:whatsapp-light",
	});
}

export default Component;
