import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oln_hsbub.css';
import '../../css/c/cz5v8xb7m.css';
import '../../css/d/dvhuwqk0u.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oln_hsbub"/><path class="cz5v8xb7m"/><path class="dvhuwqk0u"/>`,
		"fallback": "flag:gb-sct-4x3",
	});
}

export default Component;
