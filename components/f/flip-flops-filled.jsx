import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/twn0s2b5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="twn0s2b5s"/>`,
		"fallback": "tabler:flip-flops-filled",
	});
}

export default Component;
