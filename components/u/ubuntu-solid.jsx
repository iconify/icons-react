import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/agxv6ubut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="agxv6ubut"/>`,
		"fallback": "iconaut:ubuntu-solid",
	});
}

export default Component;
