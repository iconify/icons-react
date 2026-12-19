import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l304ucczz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l304ucczz"/>`,
		"fallback": "qingicon:circle-arrow-out-down-left-s",
	});
}

export default Component;
