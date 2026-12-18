import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/ze0b-btwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ze0b-btwc"/>`,
		"fallback": "kubai-line:square-dashed",
	});
}

export default Component;
