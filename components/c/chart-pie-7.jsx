import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lhh9dxbtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lhh9dxbtr"/>`,
		"fallback": "qingicon:chart-pie-7",
	});
}

export default Component;
