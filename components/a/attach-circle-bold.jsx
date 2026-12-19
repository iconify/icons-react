import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c8e2fdc7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c8e2fdc7x"/>`,
		"fallback": "fmicon:attach-circle-bold",
	});
}

export default Component;
