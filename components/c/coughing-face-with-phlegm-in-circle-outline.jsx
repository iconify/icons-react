import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i3zmdubni.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i3zmdubni"/>`,
		"fallback": "pinhead:coughing-face-with-phlegm-in-circle-outline",
	});
}

export default Component;
