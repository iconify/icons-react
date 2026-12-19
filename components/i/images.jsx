import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xny23ikxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xny23ikxf"/>`,
		"fallback": "qingicon:images",
	});
}

export default Component;
