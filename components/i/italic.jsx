import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dliy5gbst.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dliy5gbst"/>`,
		"fallback": "kubai-line:italic",
	});
}

export default Component;
