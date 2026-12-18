import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qptcgzbjv.css';
import '../../css/h/hsz4nssqr.css';
import '../../css/i/iq1r4zxkt.css';
import '../../css/x/xre9boxnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qptcgzbjv"/><rect class="hsz4nssqr"/><rect class="iq1r4zxkt"/><path class="xre9boxnf"/></g>`,
		"fallback": "nodo:cattail",
	});
}

export default Component;
