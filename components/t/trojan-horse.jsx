import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/odt00mbod.css';
import '../../css/a/aaymhlb8p.css';
import '../../css/s/s-p4unffj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="odt00mbod"/><line x1="7" x2="7" y1="14" y2="17.25"/><line x1="15.5" x2="15.5" y1="14" y2="17.25"/><line x1="3.5" x2="20.5" y1="17.25" y2="17.25"/><circle class="aaymhlb8p"/><circle class="s-p4unffj"/></g>`,
		"fallback": "nodo:trojan-horse",
	});
}

export default Component;
