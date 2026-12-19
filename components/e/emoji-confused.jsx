import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ovj1-ybvi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ovj1-ybvi"/>`,
		"fallback": "qingicon:emoji-confused",
	});
}

export default Component;
