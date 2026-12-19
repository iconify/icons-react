import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/v/vriw0rbom.css';
import '../../css/l/l7s1-ybii.css';
import '../../css/o/ob274dbct.css';
import '../../css/b/bjisu9bwn.css';
import '../../css/o/obc2pd2aj.css';
import '../../css/h/h00wk9hqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="vriw0rbom"/><path class="l7s1-ybii"/><path class="ob274dbct"/><path class="bjisu9bwn"/></g><path class="obc2pd2aj"/><path class="h00wk9hqi"/></g>`,
		"fallback": "fmicon:pen-remove-twotone",
	});
}

export default Component;
