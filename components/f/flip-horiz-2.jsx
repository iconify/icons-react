import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n7irx0b-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n7irx0b-n"/>`,
		"fallback": "qingicon:flip-horiz-2",
	});
}

export default Component;
