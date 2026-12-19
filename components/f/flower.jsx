import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t5tok6bpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t5tok6bpx"/>`,
		"fallback": "qingicon:flower",
	});
}

export default Component;
