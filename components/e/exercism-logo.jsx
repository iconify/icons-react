import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lv05-nswh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lv05-nswh"/>`,
		"fallback": "kineticons:exercism-logo",
	});
}

export default Component;
