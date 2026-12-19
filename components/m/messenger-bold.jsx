import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h9yi3fb-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h9yi3fb-d"/>`,
		"fallback": "fmicon:messenger-bold",
	});
}

export default Component;
