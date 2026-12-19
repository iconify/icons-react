import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl8l3mumv.css';
import '../../css/o/oilpl36ld.css';
import '../../css/f/fldn26bwk.css';
import '../../css/r/r9lbi9bqf.css';
import '../../css/e/evpfpabnw.css';
import '../../css/m/mvawa_bgi.css';
import '../../css/j/jcf5yeb3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yl8l3mumv"/><path class="oilpl36ld"/><path class="fldn26bwk"/><path class="r9lbi9bqf"/><path class="evpfpabnw"/><path class="mvawa_bgi"/><path class="jcf5yeb3a"/></g>`,
		"fallback": "fmicon:card-receive-broken",
	});
}

export default Component;
