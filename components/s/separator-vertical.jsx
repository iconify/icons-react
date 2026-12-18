import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/f/fxk9hhbxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dxon-mtqm"/><path class="fxk9hhbxn"/></g>`,
		"fallback": "biskit:separator-vertical",
	});
}

export default Component;
