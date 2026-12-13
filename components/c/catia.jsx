import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ydt-ugs4f.css';

const viewBox = {"width":199,"height":53};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ydt-ugs4f"/>`,
		"fallback": "thesvg-color:catia",
	});
}

export default Component;
