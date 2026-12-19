import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sif83o4yx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sif83o4yx"/>`,
		"fallback": "qingicon:superscript",
	});
}

export default Component;
