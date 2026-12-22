import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o3g7wckrk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o3g7wckrk"/>`,
		"fallback": "kubai-line:arrow-down",
	});
}

export default Component;
