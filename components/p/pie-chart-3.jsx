import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p5i-887ng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p5i-887ng"/>`,
		"fallback": "biskit:pie-chart-3",
	});
}

export default Component;
