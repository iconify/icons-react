import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nxf7ol1-y.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nxf7ol1-y"/>`,
		"fallback": "pinhead:vinyl-record",
	});
}

export default Component;
