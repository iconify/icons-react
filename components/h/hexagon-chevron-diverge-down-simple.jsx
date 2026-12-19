import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bsxy-gbjb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bsxy-gbjb"/>`,
		"fallback": "qingicon:hexagon-chevron-diverge-down-simple",
	});
}

export default Component;
