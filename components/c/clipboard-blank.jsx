import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q8sv8fb-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q8sv8fb-b"/>`,
		"fallback": "biskit:clipboard-blank",
	});
}

export default Component;
