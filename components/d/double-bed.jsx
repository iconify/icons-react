import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zrpwn4f2a.css';
import '../../css/x/x1s5i1gkm.css';
import '../../css/d/djzz_r2ay.css';
import '../../css/r/r8077f2os.css';
import '../../css/m/m-fwy0bjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zrpwn4f2a"/><rect class="x1s5i1gkm"/><rect class="djzz_r2ay"/><rect class="r8077f2os"/><line x1="3" x2="21" y1="14.5" y2="14.5"/><path class="m-fwy0bjl"/></g>`,
		"fallback": "nodo:double-bed",
	});
}

export default Component;
