import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j8lsd0bfa.css';
import '../../css/d/d_qng1z0y.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j8lsd0bfa"/><path clip-rule="evenodd" class="d_qng1z0y"/>`,
		"fallback": "qlementine-icons:ear-16",
	});
}

export default Component;
