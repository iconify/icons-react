import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/c/cnblzibgy.css';
import '../../css/k/kexaihbvp.css';
import '../../css/g/g87s8ccjg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="3" x2="21" y1="8" y2="8"/><line x1="9" x2="9" y1="8" y2="21"/><line x1="15" x2="15" y1="8" y2="21"/><line x1="3" x2="21" y1="14.5" y2="14.5"/><circle class="cnblzibgy"/><circle class="kexaihbvp"/><circle class="g87s8ccjg"/></g>`,
		"fallback": "nodo:bingo",
	});
}

export default Component;
