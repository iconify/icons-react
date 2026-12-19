import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z1q06mdsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary z1q06mdsl"/>`,
		"fallback": "iconaut:sparkle-off-duotone",
	});
}

export default Component;
