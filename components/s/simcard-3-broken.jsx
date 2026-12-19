import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wcv6uybpg.css';
import '../../css/h/hqdxi7b2j.css';
import '../../css/l/ldk11jbdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wcv6uybpg"/><path class="hqdxi7b2j"/><path class="ldk11jbdi"/></g>`,
		"fallback": "fmicon:simcard-3-broken",
	});
}

export default Component;
