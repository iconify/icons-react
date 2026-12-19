import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tkkbn6btw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tkkbn6btw"/>`,
		"fallback": "qingicon:sidebar-top-close",
	});
}

export default Component;
