import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r6_ntobas.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r6_ntobas"/>`,
		"fallback": "kubai-line:undo-2",
	});
}

export default Component;
