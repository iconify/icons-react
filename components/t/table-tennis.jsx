import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nle5sdbwf.css';
import '../../css/p/pm72gg10y.css';
import '../../css/y/y-md64m4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="nle5sdbwf"/><path class="pm72gg10y"/><circle class="y-md64m4m"/></g>`,
		"fallback": "nodo:table-tennis",
	});
}

export default Component;
