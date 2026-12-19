import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/op4wgbbgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="op4wgbbgw"/>`,
		"fallback": "fmicon:arrow-down-bold",
	});
}

export default Component;
