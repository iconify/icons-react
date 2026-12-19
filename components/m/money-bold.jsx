import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x66tr2bqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x66tr2bqf"/>`,
		"fallback": "fmicon:money-bold",
	});
}

export default Component;
