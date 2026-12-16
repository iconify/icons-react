import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/ph4-j7bom.css';
import '../../css/c/chz3t724v.css';
import '../../css/f/fblcyyqvf.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ph4-j7bom"/><path class="chz3t724v"/><path class="fblcyyqvf"/>`,
		"fallback": "thesvg-color:rutube",
	});
}

export default Component;
