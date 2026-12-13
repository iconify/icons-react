import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tk0l8f9-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tk0l8f9-y"/>`,
		"fallback": "cbi:echo-studio-gen-3",
	});
}

export default Component;
