import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgkoftbnf.css';
import '../../css/n/njjxklfjm.css';
import '../../css/s/s9d8c4bsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgkoftbnf"/><line x1="9" x2="20" y1="9.5" y2="7.5"/><circle class="njjxklfjm"/><path class="s9d8c4bsj"/></g>`,
		"fallback": "nodo:music-plus",
	});
}

export default Component;
