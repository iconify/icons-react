import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bj87u5bkd.css';
import '../../css/e/e1-um9bbt.css';
import '../../css/l/lblxk3kne.css';
import '../../css/h/h5carrilg.css';
import '../../css/a/aad9zxbur.css';
import '../../css/j/jx2saif0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bj87u5bkd"/><path class="e1-um9bbt"/><path class="lblxk3kne"/><path class="h5carrilg"/><path class="aad9zxbur"/><path class="jx2saif0h"/></g>`,
		"fallback": "fmicon:empty-wallet-time-twotone",
	});
}

export default Component;
