import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wdh1h3b9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wdh1h3b9w"/>`,
		"fallback": "qingicon:arrow-bracket-down",
	});
}

export default Component;
