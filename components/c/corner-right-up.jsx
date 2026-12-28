import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rtor1cc2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rtor1cc2w"/>`,
		"fallback": "kubai-line:corner-right-up",
	});
}

export default Component;
