import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ewy_zgb8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ewy_zgb8e"/>`,
		"fallback": "qingicon:flow-dot-to-dot",
	});
}

export default Component;
