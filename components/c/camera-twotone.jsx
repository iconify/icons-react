import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d2wj_xbtz.css';
import '../../css/o/ogj_xfbcs.css';
import '../../css/w/wktl6jbdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d2wj_xbtz"/><path class="ogj_xfbcs"/><path class="wktl6jbdu"/></g>`,
		"fallback": "fmicon:camera-twotone",
	});
}

export default Component;
