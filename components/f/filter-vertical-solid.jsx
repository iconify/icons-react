import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mmjkwvjvj.css';
import '../../css/f/f72dihb5t.css';
import '../../css/d/dp5-r0b-p.css';
import '../../css/s/sh-x-2b5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mmjkwvjvj"/><path class="f72dihb5t"/><path class="dp5-r0b-p"/><path class="sh-x-2b5j"/>`,
		"fallback": "pikaicons:filter-vertical-solid",
	});
}

export default Component;
