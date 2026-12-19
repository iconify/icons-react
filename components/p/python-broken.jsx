import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r12pugxed.css';
import '../../css/c/cmg42h2qh.css';
import '../../css/k/k1sx97bmv.css';
import '../../css/z/zf081iufz.css';
import '../../css/t/tmwx3ibea.css';
import '../../css/g/g-52axbqc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r12pugxed"/><path class="cmg42h2qh"/><path class="k1sx97bmv"/><path class="zf081iufz"/><path class="tmwx3ibea"/><path class="g-52axbqc"/></g>`,
		"fallback": "fmicon:python-broken",
	});
}

export default Component;
