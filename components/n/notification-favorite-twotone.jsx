import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/plb531jgb.css';
import '../../css/d/dd4jqlbvr.css';
import '../../css/g/giynaibux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="plb531jgb"/><path class="dd4jqlbvr"/><path class="giynaibux"/></g>`,
		"fallback": "fmicon:notification-favorite-twotone",
	});
}

export default Component;
