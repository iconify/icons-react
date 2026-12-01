import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nx3cogbkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nx3cogbkq"/>`,
		"fallback": "tabler:layout-navbar-inactive-filled",
	});
}

export default Component;
