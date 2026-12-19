import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5cy-rbvm.css';
import '../../css/l/lhg912b7d.css';
import '../../css/t/t69otlbxx.css';
import '../../css/p/pwlh_-bkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b5cy-rbvm"/><path class="lhg912b7d"/><path class="t69otlbxx"/><path class="pwlh_-bkh"/></g>`,
		"fallback": "fmicon:gemini-twotone",
	});
}

export default Component;
