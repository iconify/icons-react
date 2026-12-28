import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9pj2tb3i.css';
import '../../css/d/d3i8gwbvo.css';
import '../../css/k/klnx-t29h.css';
import '../../css/c/c5t115b9s.css';
import '../../css/e/ejjgkubxe.css';
import '../../css/g/g10333blk.css';
import '../../css/m/mzducebtt.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y9pj2tb3i"/><path class="d3i8gwbvo"/><path class="klnx-t29h"/><path class="c5t115b9s"/><path class="ejjgkubxe"/><path class="g10333blk"/><path class="mzducebtt"/>`,
		"fallback": "flag:cu-4x3",
	});
}

export default Component;
