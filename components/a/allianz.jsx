import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pzsvnxq4s.css';

const viewBox = {"width":399.76,"height":99.15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pzsvnxq4s"/>`,
		"fallback": "thesvg-color:allianz",
	});
}

export default Component;
