import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ftrg8xuzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ftrg8xuzw"/>`,
		"fallback": "fmicon:copyright-bold",
	});
}

export default Component;
