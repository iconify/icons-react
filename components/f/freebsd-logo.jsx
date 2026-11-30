import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ivgl-rb3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ivgl-rb3r"/>`,
		"fallback": "kineticons:freebsd-logo",
	});
}

export default Component;
