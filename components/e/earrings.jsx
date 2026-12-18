import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z9jyq0bmf.css';
import '../../css/j/jk46vhohq.css';
import '../../css/h/htj_-n_qh.css';
import '../../css/w/w1ugcsixz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="z9jyq0bmf"/><line x1="7" x2="7" y1="6.75" y2="10"/><path class="jk46vhohq"/><circle class="htj_-n_qh"/><line x1="17" x2="17" y1="6.75" y2="10"/><path class="w1ugcsixz"/></g>`,
		"fallback": "nodo:earrings",
	});
}

export default Component;
