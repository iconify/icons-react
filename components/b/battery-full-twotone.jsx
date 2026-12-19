import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sa_ppxb3l.css';
import '../../css/m/mrcs0_b-i.css';
import '../../css/e/eca2w2s8y.css';
import '../../css/w/wq3rpzbev.css';
import '../../css/x/xtaeqzboq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sa_ppxb3l"/><path class="mrcs0_b-i"/><path class="eca2w2s8y"/><path class="wq3rpzbev"/><path class="xtaeqzboq"/></g>`,
		"fallback": "fmicon:battery-full-twotone",
	});
}

export default Component;
