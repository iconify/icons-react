import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fxyn1lntg.css';
import '../../css/o/omqvnebre.css';
import '../../css/l/ll-omk4ma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fxyn1lntg"/><path class="omqvnebre"/><path class="ll-omk4ma"/></g>`,
		"fallback": "kubai-line:target",
	});
}

export default Component;
