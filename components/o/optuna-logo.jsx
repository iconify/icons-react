import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dg19h8b1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dg19h8b1l"/>`,
		"fallback": "kineticons:optuna-logo",
	});
}

export default Component;
