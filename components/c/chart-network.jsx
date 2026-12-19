import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kjnh1mbna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kjnh1mbna"/>`,
		"fallback": "qingicon:chart-network",
	});
}

export default Component;
