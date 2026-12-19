import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rt06tnbkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rt06tnbkz"/>`,
		"fallback": "qingicon:arrow-corner-u-down-left",
	});
}

export default Component;
