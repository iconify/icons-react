import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zlkm9ll8l.css';
import '../../css/t/te-ox0bou.css';
import '../../css/p/pwy9az4qp.css';
import '../../css/x/x45yngbyc.css';
import '../../css/b/bac-qnlcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zlkm9ll8l"/><path class="te-ox0bou"/><path class="pwy9az4qp"/><path class="x45yngbyc"/><path class="bac-qnlcf"/></g>`,
		"fallback": "fmicon:security-card-twotone",
	});
}

export default Component;
