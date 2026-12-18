import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/ddh7y6b2l.css';
import '../../css/m/mpgx7hbgs.css';
import '../../css/a/a744f-bzg.css';
import '../../css/w/wrtjykofq.css';
import '../../css/j/jt78-cc3a.css';
import '../../css/o/oj-968b-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ddh7y6b2l"/><path class="mpgx7hbgs"/><path class="a744f-bzg"/><path class="wrtjykofq"/><path class="jt78-cc3a"/><path class="oj-968b-k"/></g>`,
		"fallback": "biskit:grip-vertical",
	});
}

export default Component;
