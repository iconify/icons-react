import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/svjwwdb4x.css';
import '../../css/i/ihqfj4mfn.css';
import '../../css/o/ohs7m0bqf.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="svjwwdb4x"/><path class="ihqfj4mfn"/><path class="ohs7m0bqf"/>`,
		"fallback": "flag:ax-1x1",
	});
}

export default Component;
