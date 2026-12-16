import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hud439bqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hud439bqf"/>`,
		"fallback": "withicons:badge-plus-gloss",
	});
}

export default Component;
