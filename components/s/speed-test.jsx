import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x2slb9y3g.css';
import '../../css/n/nxcjk5gco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x2slb9y3g"/><circle class="nxcjk5gco"/><line x1="13.12" x2="15.86" y1="12.66" y2="9.4"/></g>`,
		"fallback": "nodo:speed-test",
	});
}

export default Component;
