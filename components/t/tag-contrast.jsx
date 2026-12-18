import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qsruocbmi.css';
import '../../css/c/c6lg_22eo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qsruocbmi"/><path class="c6lg_22eo"/>`,
		"fallback": "pikaicons:tag-contrast",
	});
}

export default Component;
