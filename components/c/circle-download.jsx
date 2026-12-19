import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tm0wl8bmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tm0wl8bmr"/>`,
		"fallback": "qingicon:circle-download",
	});
}

export default Component;
