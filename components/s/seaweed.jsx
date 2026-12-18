import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1424dnei.css';
import '../../css/f/fwhgl3kwk.css';
import '../../css/e/eak9hhbqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i1424dnei"/><line x1="3.5" x2="20.5" y1="20.75" y2="20.75"/><circle class="fwhgl3kwk"/><circle class="eak9hhbqf"/></g>`,
		"fallback": "nodo:seaweed",
	});
}

export default Component;
