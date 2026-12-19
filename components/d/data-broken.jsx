import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qq_u0fbgv.css';
import '../../css/h/hbubvpqsi.css';
import '../../css/c/c8hz7ibhg.css';
import '../../css/r/r71ro5bkk.css';
import '../../css/p/pxm31nsma.css';
import '../../css/a/aq_9n2b8q.css';
import '../../css/s/so9hvsbdd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qq_u0fbgv"/><path class="hbubvpqsi"/><path class="c8hz7ibhg"/><path class="r71ro5bkk"/><path class="pxm31nsma"/><path class="aq_9n2b8q"/><path class="so9hvsbdd"/></g>`,
		"fallback": "fmicon:data-broken",
	});
}

export default Component;
