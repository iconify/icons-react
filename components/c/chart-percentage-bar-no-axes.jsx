import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x2j7d8bwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x2j7d8bwn"/>`,
		"fallback": "qingicon:chart-percentage-bar-no-axes",
	});
}

export default Component;
