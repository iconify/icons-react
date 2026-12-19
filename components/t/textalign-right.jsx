import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9j156bja.css';
import '../../css/u/ufter-yrf.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/f/filyedt1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f9j156bja"/><path class="ufter-yrf"/><path class="fedpg_vtg"/><path class="filyedt1a"/></g>`,
		"fallback": "fmicon:textalign-right",
	});
}

export default Component;
