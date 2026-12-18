import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y3pmu-jpc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y3pmu-jpc"/>`,
		"fallback": "kubai-line:hexagon",
	});
}

export default Component;
