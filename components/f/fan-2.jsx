import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tqf_h9sqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tqf_h9sqv"/>`,
		"fallback": "qingicon:fan-2",
	});
}

export default Component;
