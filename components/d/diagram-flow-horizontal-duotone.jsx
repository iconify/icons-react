import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/j/jpa79kean.css';
import '../../css/g/gmjz-mbjh.css';
import '../../css/r/rsqk80boi.css';
import '../../css/g/gzbhqccmp.css';
import '../../css/e/eikajebrj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="jpa79kean"/><path class="gmjz-mbjh"/><path class="rsqk80boi"/><path class="gzbhqccmp"/><path class="eikajebrj"/></g>`,
		"fallback": "kineticons:diagram-flow-horizontal-duotone",
	});
}

export default Component;
