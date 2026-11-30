import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/c-is5pb0b.css';
import '../../css/m/m0a9l0otj.css';
import '../../css/w/wd2h-vusg.css';
import '../../css/w/w7j8_bchm.css';
import '../../css/a/a1flyrnqs.css';
import '../../css/c/cvxfo6b8d.css';
import '../../css/f/foqjuk41i.css';
import '../../css/j/j5unpvbrd.css';
import '../../css/j/jc7jwgblj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="c-is5pb0b"/><path class="m0a9l0otj"/><path class="wd2h-vusg"/><path class="w7j8_bchm"/><path class="a1flyrnqs"/><path class="cvxfo6b8d"/><path class="foqjuk41i"/><path class="j5unpvbrd"/><path class="jc7jwgblj"/></g>`,
		"fallback": "kineticons:sun-medium-duotone",
	});
}

export default Component;
