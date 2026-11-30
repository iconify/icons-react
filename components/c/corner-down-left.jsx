import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mu3ai534r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mu3ai534r"/>`,
		"fallback": "kubai-line:corner-down-left",
	});
}

export default Component;
