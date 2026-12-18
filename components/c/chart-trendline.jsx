import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw36_6mco.css';
import '../../css/t/t9a39bc_n.css';
import '../../css/w/wdkrbsktf.css';
import '../../css/y/y1gj6boyl.css';
import '../../css/n/nu-w0gzbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cw36_6mco"/><line x1="5.5" x2="20.5" y1="17.5" y2="5.5"/><circle class="t9a39bc_n"/><circle class="wdkrbsktf"/><circle class="y1gj6boyl"/><circle class="nu-w0gzbi"/></g>`,
		"fallback": "nodo:chart-trendline",
	});
}

export default Component;
