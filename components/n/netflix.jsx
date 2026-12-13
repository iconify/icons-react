import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ky4gs08fh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ky4gs08fh"/>`,
		"fallback": "iconaut:netflix",
	});
}

export default Component;
