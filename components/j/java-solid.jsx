import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/th_mbh73b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="th_mbh73b"/>`,
		"fallback": "iconaut:java-solid",
	});
}

export default Component;
