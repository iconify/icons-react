import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/op0erc01h.css';
import '../../css/r/rzil8mnpe.css';
import '../../css/s/s-ijl8b-g.css';
import '../../css/w/wvqc0slvz.css';
import '../../css/p/pwmtbbbgc.css';
import '../../css/c/cmsvzubck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="op0erc01h"/><path class="rzil8mnpe"/><circle class="s-ijl8b-g"/><path class="wvqc0slvz"/><circle class="pwmtbbbgc"/><path class="cmsvzubck"/></g>`,
		"fallback": "nodo:watch-party",
	});
}

export default Component;
