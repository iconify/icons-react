import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/soo5d494k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="soo5d494k"/>`,
		"fallback": "qingicon:circle-chevron-left-line",
	});
}

export default Component;
