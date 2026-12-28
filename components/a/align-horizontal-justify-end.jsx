import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jkhfx1b8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jkhfx1b8m"/>`,
		"fallback": "vadivam:align-horizontal-justify-end",
	});
}

export default Component;
