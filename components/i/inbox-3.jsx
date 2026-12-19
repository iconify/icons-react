import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/ms__krbep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ms__krbep"/>`,
		"fallback": "qingicon:inbox-3",
	});
}

export default Component;
