import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mcy06ccyx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mcy06ccyx"/>`,
		"fallback": "qingicon:chart-waterfall",
	});
}

export default Component;
