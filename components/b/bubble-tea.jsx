import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zeqfxtt1a.css';
import '../../css/c/chkrrubnp.css';
import '../../css/p/p65xir0zv.css';
import '../../css/h/hslweee7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zeqfxtt1a"/><line x1="12" x2="14.25" y1="6" y2="2.75"/><circle class="chkrrubnp"/><circle class="p65xir0zv"/><circle class="hslweee7e"/></g>`,
		"fallback": "nodo:bubble-tea",
	});
}

export default Component;
