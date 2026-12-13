import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nsjam_blp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nsjam_blp"/>`,
		"fallback": "iconaut:stability-ai-solid",
	});
}

export default Component;
