import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v0x1bifdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v0x1bifdq"/>`,
		"fallback": "thesvg:izzyondroid",
	});
}

export default Component;
