import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tr55unucn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tr55unucn"/>`,
		"fallback": "qingicon:battery-2-low",
	});
}

export default Component;
