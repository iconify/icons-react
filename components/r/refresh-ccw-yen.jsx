import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vu-l_mqpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vu-l_mqpf"/>`,
		"fallback": "qingicon:refresh-ccw-yen",
	});
}

export default Component;
