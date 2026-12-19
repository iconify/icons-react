import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/co7xydb0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="co7xydb0j"/>`,
		"fallback": "qingicon:airplay",
	});
}

export default Component;
