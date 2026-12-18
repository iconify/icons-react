import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zcrcylsxu.css';
import '../../css/w/w65t7vpsn.css';
import '../../css/d/dos_yhbgg.css';
import '../../css/e/ez1x61b2a.css';
import '../../css/z/zbcnefuyz.css';
import '../../css/u/uiz8bme6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="zcrcylsxu"/><circle class="w65t7vpsn"/><circle class="dos_yhbgg"/><circle class="ez1x61b2a"/><rect class="zbcnefuyz"/><path class="uiz8bme6n"/></g>`,
		"fallback": "nodo:drone",
	});
}

export default Component;
