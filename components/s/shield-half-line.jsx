import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/msq1o12wu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="msq1o12wu"/>`,
		"fallback": "qingicon:shield-half-line",
	});
}

export default Component;
