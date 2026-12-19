import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fm2f1lnqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fm2f1lnqk"/>`,
		"fallback": "qingicon:diamond-cross-line-top",
	});
}

export default Component;
