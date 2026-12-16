import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kf39n9c8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kf39n9c8o"/>`,
		"fallback": "meteor-icons:layout-plus",
	});
}

export default Component;
