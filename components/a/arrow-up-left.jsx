import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g17_m1xpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g17_m1xpb"/>`,
		"fallback": "kubai-line:arrow-up-left",
	});
}

export default Component;
