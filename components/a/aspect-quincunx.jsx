import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lrjcddw_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lrjcddw_u"/>`,
		"fallback": "esoteric:aspect-quincunx",
	});
}

export default Component;
