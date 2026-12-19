import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dy80idbke.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dy80idbke"/>`,
		"fallback": "qingicon:char-circle-number-angular-6",
	});
}

export default Component;
