import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z3g08yb9s.css';
import '../../css/l/lwsc-oe9o.css';
import '../../css/h/hjufsfbhx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k z3g08yb9s"/><path class="lwsc-oe9o wm-k"/><path class="hjufsfbhx wm-k"/>`,
		"fallback": "withicons-bauhaus:dumpling",
	});
}

export default Component;
