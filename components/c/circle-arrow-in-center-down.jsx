import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/osv75gbcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="osv75gbcl"/>`,
		"fallback": "qingicon:circle-arrow-in-center-down",
	});
}

export default Component;
