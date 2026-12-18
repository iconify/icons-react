import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/df3osnbch.css';
import '../../css/w/wb0662b2w.css';
import '../../css/o/oe6afibqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="df3osnbch"/><line x1="6.5" x2="2.75" y1="9" y2="9.75"/><path class="wb0662b2w"/><circle class="oe6afibqi"/></g>`,
		"fallback": "nodo:hummingbird",
	});
}

export default Component;
