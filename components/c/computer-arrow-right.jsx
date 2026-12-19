import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d9t89jbhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d9t89jbhl"/>`,
		"fallback": "qingicon:computer-arrow-right",
	});
}

export default Component;
