import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sma8vebru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sma8vebru"/>`,
		"fallback": "tabler:layout-sidebar-right-inactive-filled",
	});
}

export default Component;
