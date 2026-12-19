import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/egsrqh77k.css';
import '../../css/q/qit_5p52f.css';
import '../../css/x/xspes4f7h.css';
import '../../css/p/p7k59n-gy.css';
import '../../css/y/y586oxbud.css';
import '../../css/t/t4skigbzh.css';
import '../../css/a/axpk68-xk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="egsrqh77k"/><path class="qit_5p52f"/><path class="xspes4f7h"/><path class="p7k59n-gy"/><path class="y586oxbud"/><path class="t4skigbzh"/><path class="axpk68-xk"/></g>`,
		"fallback": "fmicon:microphone-slash-2-outline",
	});
}

export default Component;
