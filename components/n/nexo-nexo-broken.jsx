import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/o1dc7yp8t.css';
import '../../css/p/po0dg6shw.css';
import '../../css/c/c3mtu97zy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="o1dc7yp8t"/><path class="po0dg6shw"/><path class="c3mtu97zy"/></g>`,
		"fallback": "fmicon:nexo-nexo-broken",
	});
}

export default Component;
