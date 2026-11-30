import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t20i6fa1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t20i6fa1l"/>`,
		"fallback": "kubai-line:redo-2",
	});
}

export default Component;
