import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vswmw58ni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vswmw58ni"/>`,
		"fallback": "fmicon:arrow-up-bold",
	});
}

export default Component;
