import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pcnhk0b3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pcnhk0b3i"/>`,
		"fallback": "qingicon:expand-arrows-brackets-horiz",
	});
}

export default Component;
