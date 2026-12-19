import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sy_j-n15h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sy_j-n15h"/>`,
		"fallback": "qingicon:layout-panel-left",
	});
}

export default Component;
