import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l_bv05b-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l_bv05b-l"/>`,
		"fallback": "kubai-line:arrow-down-left",
	});
}

export default Component;
