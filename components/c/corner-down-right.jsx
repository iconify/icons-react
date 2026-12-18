import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g64j7mb1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g64j7mb1l"/>`,
		"fallback": "kubai-line:corner-down-right",
	});
}

export default Component;
