import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nsyyr2t8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nsyyr2t8o"/>`,
		"fallback": "qingicon:key-2",
	});
}

export default Component;
