import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bn3sltbuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bn3sltbuz"/>`,
		"fallback": "iconaut:portrait-solid",
	});
}

export default Component;
