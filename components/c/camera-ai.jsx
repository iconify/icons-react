import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/emidxgb2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="emidxgb2g"/>`,
		"fallback": "qingicon:camera-ai",
	});
}

export default Component;
