import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl8l3mumv.css';
import '../../css/o/oilpl36ld.css';
import '../../css/f/fldn26bwk.css';
import '../../css/n/nyxpfpcwd.css';
import '../../css/n/n52mgrb1s.css';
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
		"content": `<g class="hntgybcog"><path class="yl8l3mumv"/><path class="oilpl36ld"/><path class="fldn26bwk"/><path class="nyxpfpcwd"/><g class="n52mgrb1s"><path class="mvawa_bgi"/><path class="jcf5yeb3a"/></g></g>`,
		"fallback": "fmicon:card-receive-twotone",
	});
}

export default Component;
