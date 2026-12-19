import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q8yu9lb0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q8yu9lb0s"/>`,
		"fallback": "fmicon:video-bold",
	});
}

export default Component;
