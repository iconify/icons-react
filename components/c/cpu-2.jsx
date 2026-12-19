import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ns619h_ns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ns619h_ns"/>`,
		"fallback": "qingicon:cpu-2",
	});
}

export default Component;
