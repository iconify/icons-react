import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l3ov25bdw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l3ov25bdw"/>`,
		"fallback": "qingicon:4-circles-diamond-connect-2",
	});
}

export default Component;
