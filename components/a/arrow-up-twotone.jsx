import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rhidi8wfv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rhidi8wfv"/>`,
		"fallback": "fmicon:arrow-up-twotone",
	});
}

export default Component;
