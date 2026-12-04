import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t1ur2f9ll.css';

const viewBox = {"width":560,"height":560};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="t1ur2f9ll"/>`,
		"fallback": "thesvg-color:radius-light",
	});
}

export default Component;
