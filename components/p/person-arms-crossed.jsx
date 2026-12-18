import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/da736cbqf.css';
import '../../css/h/hwjleevon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="da736cbqf"/><path class="hwjleevon"/></g>`,
		"fallback": "nodo:person-arms-crossed",
	});
}

export default Component;
