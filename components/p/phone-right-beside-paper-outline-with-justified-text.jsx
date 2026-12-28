import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w6-o_eqpi.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w6-o_eqpi"/>`,
		"fallback": "pinhead:phone-right-beside-paper-outline-with-justified-text",
	});
}

export default Component;
