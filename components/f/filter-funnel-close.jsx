import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/usvzqub4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="usvzqub4b"/>`,
		"fallback": "qingicon:filter-funnel-close",
	});
}

export default Component;
