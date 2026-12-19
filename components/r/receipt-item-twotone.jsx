import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/d/dn92mx0kl.css';
import '../../css/z/z847t2bjn.css';
import '../../css/p/pcexhyb1k.css';
import '../../css/s/skuxybchh.css';
import '../../css/q/qg1h5hbwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zggie-bju"/><path class="dn92mx0kl"/><path class="z847t2bjn"/><path class="pcexhyb1k"/><path class="skuxybchh"/><path class="qg1h5hbwu"/></g>`,
		"fallback": "fmicon:receipt-item-twotone",
	});
}

export default Component;
