import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/ggabfk1wl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ggabfk1wl"/>`,
		"fallback": "kineticons:fastly-logo",
	});
}

export default Component;
