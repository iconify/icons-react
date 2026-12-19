import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hjzz2lbpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hjzz2lbpy"/>`,
		"fallback": "qingicon:more-text-style",
	});
}

export default Component;
