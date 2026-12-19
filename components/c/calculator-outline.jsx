import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g-v6jacxt.css';
import '../../css/a/azse1rbxu.css';
import '../../css/d/dd54z7b4k.css';
import '../../css/y/y0mr8589j.css';
import '../../css/b/b28j7d80q.css';
import '../../css/x/xi9xveb-j.css';
import '../../css/i/ifvjimbdn.css';
import '../../css/q/qt9ikc9is.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g-v6jacxt"/><path class="azse1rbxu"/><path class="dd54z7b4k"/><path class="y0mr8589j"/><path class="b28j7d80q"/><path class="xi9xveb-j"/><path class="ifvjimbdn"/><path class="qt9ikc9is"/></g>`,
		"fallback": "fmicon:calculator-outline",
	});
}

export default Component;
