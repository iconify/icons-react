import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xw7og7b1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xw7og7b1c"/>`,
		"fallback": "vadivam:user-round-plus",
	});
}

export default Component;
