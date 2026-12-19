import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kvb_y2bvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kvb_y2bvd"/>`,
		"fallback": "qingicon:square-dashed-dot",
	});
}

export default Component;
