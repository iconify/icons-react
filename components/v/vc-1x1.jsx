import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/n/n2bn49brd.css';
import '../../css/a/a6u5w4-5s.css';
import '../../css/k/kpfglzk7o.css';
import '../../css/c/crfxkzbhl.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="n2bn49brd"/><path class="a6u5w4-5s"/><path class="kpfglzk7o"/></g><path class="crfxkzbhl"/>`,
		"fallback": "flag:vc-1x1",
	});
}

export default Component;
