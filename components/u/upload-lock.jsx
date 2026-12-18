import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tqm3b_2-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tqm3b_2-p"/>`,
		"fallback": "nodo:upload-lock",
	});
}

export default Component;
