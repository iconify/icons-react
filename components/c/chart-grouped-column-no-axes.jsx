import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iyl_3hc9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iyl_3hc9e"/>`,
		"fallback": "qingicon:chart-grouped-column-no-axes",
	});
}

export default Component;
