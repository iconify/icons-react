import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d18lp0g1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d18lp0g1w"/>`,
		"fallback": "withicons:chart-treemap-solid",
	});
}

export default Component;
