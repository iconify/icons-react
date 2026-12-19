import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/akdvmqb_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="akdvmqb_e"/>`,
		"fallback": "qingicon:docker-hub",
	});
}

export default Component;
