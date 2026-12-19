import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/ui7qhmauz.css';
import '../../css/f/f3ht2mbis.css';
import '../../css/y/y-bm-6g9s.css';
import '../../css/o/oj8wl6b2y.css';
import '../../css/r/r2e5hdbzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="ui7qhmauz"/><path class="f3ht2mbis"/></g><path class="y-bm-6g9s"/><path class="oj8wl6b2y"/><path class="r2e5hdbzt"/></g>`,
		"fallback": "fmicon:directbox-send-twotone",
	});
}

export default Component;
