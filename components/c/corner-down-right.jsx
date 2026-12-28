import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k4wr4cc1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k4wr4cc1d"/>`,
		"fallback": "kubai-line:corner-down-right",
	});
}

export default Component;
