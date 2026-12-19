import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ltta4_bbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ltta4_bbd"/>`,
		"fallback": "qingicon:paper-simple",
	});
}

export default Component;
