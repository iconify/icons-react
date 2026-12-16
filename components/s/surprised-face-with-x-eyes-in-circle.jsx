import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gpo3xx26j.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gpo3xx26j"/>`,
		"fallback": "pinhead:surprised-face-with-x-eyes-in-circle",
	});
}

export default Component;
