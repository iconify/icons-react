import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gl0bhcc_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gl0bhcc_q"/>`,
		"fallback": "qingicon:chart-gantt-fat-no-axes",
	});
}

export default Component;
