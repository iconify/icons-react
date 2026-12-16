import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/feawvoh-l.css';
import '../../css/j/je-w6gsgh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="feawvoh-l wm-a"/><path class="je-w6gsgh wm-k"/>`,
		"fallback": "withicons-bauhaus:pilcrow",
	});
}

export default Component;
