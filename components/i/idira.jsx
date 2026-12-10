import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g55f4pmkx.css';

const viewBox = {"width":21,"height":25};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g55f4pmkx"/>`,
		"fallback": "thesvg-color:idira",
	});
}

export default Component;
