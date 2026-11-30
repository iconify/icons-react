import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/n/nb_catcjy.css';
import '../../css/l/l72z6ob4q.css';
import '../../css/x/xavbjfy9t.css';
import '../../css/y/yyswytbkd.css';
import '../../css/g/g41fpu6mn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="nb_catcjy"/><path class="l72z6ob4q"/><path class="xavbjfy9t"/><path class="yyswytbkd"/><path class="g41fpu6mn"/></g>`,
		"fallback": "kineticons:rotate-ccw-key-duotone",
	});
}

export default Component;
