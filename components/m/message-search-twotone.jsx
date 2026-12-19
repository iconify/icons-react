import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q-butqops.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tboei9bqv.css';
import '../../css/w/wqk_u-fqd.css';
import '../../css/d/da4pueb-l.css';
import '../../css/d/d0355ac2a.css';
import '../../css/f/fzenas9bs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q-butqops"/><g class="n52mgrb1s"><path class="tboei9bqv"/><path class="wqk_u-fqd"/></g><path class="da4pueb-l"/><path class="d0355ac2a"/><path class="fzenas9bs"/></g>`,
		"fallback": "fmicon:message-search-twotone",
	});
}

export default Component;
