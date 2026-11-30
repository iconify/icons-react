import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d74-8rb-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d74-8rb-n"/>`,
		"fallback": "kineticons:mixpanel-logo",
	});
}

export default Component;
