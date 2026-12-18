import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eyklg9bre.css';
import '../../css/a/alfp22bhc.css';
import '../../css/h/hkpegh6ld.css';
import '../../css/t/ts3nldyxi.css';
import '../../css/z/zt3skxb3p.css';
import '../../css/e/ejc3xw1of.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="eyklg9bre"/><line x1="6.25" x2="3.5" y1="15" y2="20.75"/><circle class="alfp22bhc"/><path class="hkpegh6ld"/><circle class="ts3nldyxi"/><circle class="zt3skxb3p"/><path class="ejc3xw1of"/></g>`,
		"fallback": "nodo:bubble-wand",
	});
}

export default Component;
