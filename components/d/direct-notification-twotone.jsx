import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i04rsq5nr.css';
import '../../css/p/plb531jgb.css';
import '../../css/d/dd4jqlbvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i04rsq5nr"/><path class="plb531jgb"/><path class="dd4jqlbvr"/></g>`,
		"fallback": "fmicon:direct-notification-twotone",
	});
}

export default Component;
