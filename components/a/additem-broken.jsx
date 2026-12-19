import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/njthbgb6i.css';
import '../../css/p/p0h0w8bwx.css';
import '../../css/o/oyq_b7b-s.css';
import '../../css/i/i9bc8tbsc.css';
import '../../css/d/dnbdz5s7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="njthbgb6i"/><path class="p0h0w8bwx"/><path class="oyq_b7b-s"/><path class="i9bc8tbsc"/><path class="dnbdz5s7e"/></g>`,
		"fallback": "fmicon:additem-broken",
	});
}

export default Component;
