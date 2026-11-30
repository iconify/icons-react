import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lfa3hrbpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lfa3hrbpi"/>`,
		"fallback": "kineticons:wagtail-logo",
	});
}

export default Component;
