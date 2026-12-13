import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wfmwm4bfn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wfmwm4bfn"/>`,
		"fallback": "meteor-icons:undo",
	});
}

export default Component;
