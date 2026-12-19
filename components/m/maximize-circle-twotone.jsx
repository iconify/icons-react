import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/ir56yqbqb.css';
import '../../css/x/xutw2o6ms.css';
import '../../css/y/yfdaaebko.css';
import '../../css/s/shwz8ebps.css';
import '../../css/v/vof6erbjx.css';
import '../../css/j/ji16ye2wa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g clip-rule="evenodd" class="n1lsf0bnc"><g class="n52mgrb1s"><path class="ir56yqbqb"/><path class="xutw2o6ms"/><path class="yfdaaebko"/><path class="shwz8ebps"/></g><path class="vof6erbjx"/><path class="ji16ye2wa"/></g>`,
		"fallback": "fmicon:maximize-circle-twotone",
	});
}

export default Component;
