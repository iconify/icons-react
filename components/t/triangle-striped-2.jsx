import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oo2yo3tdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oo2yo3tdj"/>`,
		"fallback": "qingicon:triangle-striped-2",
	});
}

export default Component;
