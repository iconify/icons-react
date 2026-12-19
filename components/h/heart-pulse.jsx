import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ezab-43sm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ezab-43sm"/>`,
		"fallback": "qingicon:heart-pulse",
	});
}

export default Component;
