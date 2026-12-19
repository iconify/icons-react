import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cjai2lb-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cjai2lb-t"/>`,
		"fallback": "fmicon:more-circle-bold",
	});
}

export default Component;
