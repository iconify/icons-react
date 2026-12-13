import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a78sz7o8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a78sz7o8x"/>`,
		"fallback": "iconaut:visa-solid",
	});
}

export default Component;
