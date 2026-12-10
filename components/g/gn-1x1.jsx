import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/n/nzas2s0jy.css';
import '../../css/i/ijh6tz2bp.css';
import '../../css/f/fh7f98b3c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="nzas2s0jy"/><path class="ijh6tz2bp"/><path class="fh7f98b3c"/></g>`,
		"fallback": "flag:gn-1x1",
	});
}

export default Component;
