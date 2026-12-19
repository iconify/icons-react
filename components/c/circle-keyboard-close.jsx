import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p4n9w-bdh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p4n9w-bdh"/>`,
		"fallback": "qingicon:circle-keyboard-close",
	});
}

export default Component;
