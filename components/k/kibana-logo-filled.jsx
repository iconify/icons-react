import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o1f7_odif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o1f7_odif"/>`,
		"fallback": "kineticons:kibana-logo-filled",
	});
}

export default Component;
