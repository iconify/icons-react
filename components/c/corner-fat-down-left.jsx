import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qjl0-e3_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qjl0-e3_a"/>`,
		"fallback": "qingicon:corner-fat-down-left",
	});
}

export default Component;
