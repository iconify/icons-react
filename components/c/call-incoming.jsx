import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2qqsnbjy.css';
import '../../css/n/n-u13fb1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="d2qqsnbjy"/><path class="n-u13fb1g"/></g>`,
		"fallback": "fmicon:call-incoming",
	});
}

export default Component;
