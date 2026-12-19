import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2qqsnbjy.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/u/unh4hegot.css';
import '../../css/a/aao9s1bvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="d2qqsnbjy"/><g class="q6jngzbaq"><path class="unh4hegot"/><path class="aao9s1bvw"/></g></g>`,
		"fallback": "fmicon:call-remove-twotone",
	});
}

export default Component;
