import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/u40er6bba.css';
import '../../css/g/gklhx3bqs.css';
import '../../css/p/pc6dnuxqq.css';
import '../../css/j/jzgwjxbrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="u40er6bba"/><g class="gklhx3bqs"><path class="pc6dnuxqq"/><path class="jzgwjxbrg"/></g></g>`,
		"fallback": "fmicon:location-cross-twotone",
	});
}

export default Component;
