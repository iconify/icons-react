import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/you8tcc2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="you8tcc2o"/>`,
		"fallback": "kineticons:rancher-logo-filled",
	});
}

export default Component;
