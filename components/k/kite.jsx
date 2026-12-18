import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i959vt7hd.css';
import '../../css/y/ybq1rmb2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i959vt7hd"/><line x1="16.25" x2="10.96" y1="3.11" y2="14.44"/><line x1="18.53" x2="10.37" y1="8.86" y2="5.06"/><path class="ybq1rmb2x"/><line x1="8.25" x2="9.75" y1="17.5" y2="19.75"/><line x1="4.25" x2="5.75" y1="18.75" y2="21"/></g>`,
		"fallback": "nodo:kite",
	});
}

export default Component;
