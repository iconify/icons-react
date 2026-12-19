import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z-cfyig1n.css';
import '../../css/t/tcneppb0d.css';
import '../../css/i/ix9agd63o.css';
import '../../css/z/zuss89b1v.css';
import '../../css/q/qc0yrgbht.css';
import '../../css/p/pxyheqb6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z-cfyig1n"/><path class="tcneppb0d"/><path class="ix9agd63o"/><path class="zuss89b1v"/><path class="qc0yrgbht"/><path class="pxyheqb6v"/></g>`,
		"fallback": "fmicon:theta-theta",
	});
}

export default Component;
