import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tgr5qsbbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tgr5qsbbc"/>`,
		"fallback": "qingicon:shape-star-8",
	});
}

export default Component;
