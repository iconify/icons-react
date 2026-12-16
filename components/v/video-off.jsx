import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bff0-z16m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bff0-z16m"/>`,
		"fallback": "meteor-icons:video-off",
	});
}

export default Component;
