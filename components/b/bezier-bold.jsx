import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eok4ppbsf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eok4ppbsf"/>`,
		"fallback": "fmicon:bezier-bold",
	});
}

export default Component;
