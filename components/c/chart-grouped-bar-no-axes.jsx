import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l6_m9_tjf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l6_m9_tjf"/>`,
		"fallback": "qingicon:chart-grouped-bar-no-axes",
	});
}

export default Component;
