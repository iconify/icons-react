import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cen-2-bvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cen-2-bvu"/>`,
		"fallback": "qingicon:chart-network-no-axes",
	});
}

export default Component;
