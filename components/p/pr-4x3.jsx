import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z8xb6cbxp.css';
import '../../css/d/d3i8gwbvo.css';
import '../../css/n/nf6y-kbry.css';
import '../../css/c/c5t115b9s.css';
import '../../css/h/hchfz2h3t.css';
import '../../css/v/vuuk3cchh.css';
import '../../css/m/mzducebtt.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z8xb6cbxp"/><path class="d3i8gwbvo"/><path class="nf6y-kbry"/><path class="c5t115b9s"/><path class="hchfz2h3t"/><path class="vuuk3cchh"/><path class="mzducebtt"/>`,
		"fallback": "flag:pr-4x3",
	});
}

export default Component;
