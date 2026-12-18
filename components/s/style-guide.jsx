import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cidv6kboi.css';
import '../../css/j/jrwv21bsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="cidv6kboi"/><line x1="8" x2="8" y1="3" y2="21"/><circle class="jrwv21bsq"/><line x1="11" x2="17" y1="14" y2="14"/><line x1="11" x2="15" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:style-guide",
	});
}

export default Component;
