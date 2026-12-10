import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/x/x7e0t8bro.css';
import '../../css/i/ijh6tz2bp.css';
import '../../css/l/laz6hpb4c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="x7e0t8bro"/><path class="ijh6tz2bp"/><path class="laz6hpb4c"/></g>`,
		"fallback": "flag:ro-1x1",
	});
}

export default Component;
