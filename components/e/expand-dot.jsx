import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ues1nexzi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ues1nexzi"/>`,
		"fallback": "qingicon:expand-dot",
	});
}

export default Component;
