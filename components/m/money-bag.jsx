import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvnuvxepl.css';
import '../../css/u/uaalk7s6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yvnuvxepl"/><path class="uaalk7s6d"/></g>`,
		"fallback": "biskit:money-bag",
	});
}

export default Component;
