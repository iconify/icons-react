import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qysxunbov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qysxunbov"/>`,
		"fallback": "qingicon:chart-pie-6",
	});
}

export default Component;
