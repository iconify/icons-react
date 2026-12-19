import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/akvnvwm5h.css';
import '../../css/u/ukshtwbli.css';
import '../../css/q/qhudq5byn.css';
import '../../css/o/o90qhcbbt.css';
import '../../css/t/tasl-pbvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="akvnvwm5h"/><path class="ukshtwbli"/><path class="qhudq5byn"/><path class="o90qhcbbt"/><path class="tasl-pbvh"/></g>`,
		"fallback": "fmicon:magicpen-broken",
	});
}

export default Component;
