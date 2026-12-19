import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xmmke1b1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xmmke1b1w"/>`,
		"fallback": "fmicon:strongbox-2-bold",
	});
}

export default Component;
