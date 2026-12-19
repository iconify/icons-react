import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/d/dn92mx0kl.css';
import '../../css/j/jcdv9qt4m.css';
import '../../css/s/sc7sgfbrh.css';
import '../../css/s/s0o1g-b9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zggie-bju"/><path class="dn92mx0kl"/><path class="jcdv9qt4m"/><path class="sc7sgfbrh"/><path class="s0o1g-b9j"/></g>`,
		"fallback": "fmicon:receipt-discount-twotone",
	});
}

export default Component;
