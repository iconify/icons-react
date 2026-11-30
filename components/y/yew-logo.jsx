import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fwes63wer.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fwes63wer"/>`,
		"fallback": "kineticons:yew-logo",
	});
}

export default Component;
