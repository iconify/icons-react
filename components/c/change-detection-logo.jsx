import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lx9wtac2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lx9wtac2v"/>`,
		"fallback": "kineticons:change-detection-logo",
	});
}

export default Component;
