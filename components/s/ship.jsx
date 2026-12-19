import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yhpk5gblw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yhpk5gblw"/>`,
		"fallback": "qingicon:ship",
	});
}

export default Component;
