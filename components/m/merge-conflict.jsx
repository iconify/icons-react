import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2hyaab2l.css';
import '../../css/p/pmgxe6ilg.css';
import '../../css/v/vngs2ubgi.css';
import '../../css/o/on2z2q9bo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="f2hyaab2l"/><circle class="pmgxe6ilg"/><line x1="6.5" x2="6.5" y1="7.75" y2="21"/><path class="vngs2ubgi"/><line x1="17.5" x2="17.5" y1="14.75" y2="17"/><circle class="on2z2q9bo"/></g>`,
		"fallback": "nodo:merge-conflict",
	});
}

export default Component;
