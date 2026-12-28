import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g35-i3vnh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g35-i3vnh"/>`,
		"fallback": "vadivam:user-round-x",
	});
}

export default Component;
