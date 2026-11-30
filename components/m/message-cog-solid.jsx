import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ljf187bah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ljf187bah"/>`,
		"fallback": "iconaut:message-cog-solid",
	});
}

export default Component;
