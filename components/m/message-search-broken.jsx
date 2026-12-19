import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q-butqops.css';
import '../../css/t/tgylegb6u.css';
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
		"content": `<g class="hntgybcog"><path class="q-butqops"/><path class="tgylegb6u"/><path class="wqk_u-fqd"/><path class="da4pueb-l"/><path class="d0355ac2a"/><path class="fzenas9bs"/></g>`,
		"fallback": "fmicon:message-search-broken",
	});
}

export default Component;
