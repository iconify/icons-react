import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gv986k5rf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gv986k5rf"/>`,
		"fallback": "kubai-line:infinity",
	});
}

export default Component;
