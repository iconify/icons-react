import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/ziary4bno.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ziary4bno"/>`,
		"fallback": "withicons:arrow-big-left-gloss",
	});
}

export default Component;
