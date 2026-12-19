import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wyr_znblg.css';
import '../../css/y/ywefidb_h.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wyr_znblg"/><path class="ywefidb_h"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:shield-slash",
	});
}

export default Component;
