import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x-5hm1bgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x-5hm1bgo"/>`,
		"fallback": "thesvg-color:vgen",
	});
}

export default Component;
