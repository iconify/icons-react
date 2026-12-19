import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2qqsnbjy.css';
import '../../css/l/lg9bhyb3j.css';
import '../../css/c/cpr5gcckt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="d2qqsnbjy"/><path class="lg9bhyb3j"/><path class="cpr5gcckt"/></g>`,
		"fallback": "fmicon:call-calling",
	});
}

export default Component;
