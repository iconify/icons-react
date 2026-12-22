import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/ke5i9dbrq.css';
import '../../css/k/kbh_ifb6t.css';
import '../../css/z/zq68yibvd.css';
import '../../css/p/plznf9b1k.css';
import '../../css/m/mhvz9gb_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ke5i9dbrq"/><path class="kbh_ifb6t"/><path class="zq68yibvd"/><path class="plznf9b1k"/><path class="mhvz9gb_b"/></g>`,
		"fallback": "matita:text-quote",
	});
}

export default Component;
