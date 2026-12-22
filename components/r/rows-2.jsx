import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/j4a6tbbpf.css';
import '../../css/y/y7bp6w98n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="j4a6tbbpf"/><path class="y7bp6w98n"/></g>`,
		"fallback": "matita:rows-2",
	});
}

export default Component;
