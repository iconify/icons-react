import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xlq0h0wkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xlq0h0wkf"/>`,
		"fallback": "kubai-line:speaker",
	});
}

export default Component;
