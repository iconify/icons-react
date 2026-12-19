import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/opvfnac1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="opvfnac1l"/>`,
		"fallback": "qingicon:chart-candlestick-no-axes",
	});
}

export default Component;
