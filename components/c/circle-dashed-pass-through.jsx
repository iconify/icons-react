import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hw01--abh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hw01--abh"/>`,
		"fallback": "qingicon:circle-dashed-pass-through",
	});
}

export default Component;
