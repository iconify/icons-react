import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rth7w3b1s.css';
import '../../css/o/om4ip0b0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rth7w3b1s wm-k"/><path class="om4ip0b0n wm-a"/>`,
		"fallback": "withicons-bauhaus:chili",
	});
}

export default Component;
