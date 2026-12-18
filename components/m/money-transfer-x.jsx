import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/znqoszb9u.css';
import '../../css/v/vhylgtbow.css';
import '../../css/z/z7_2gimqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="znqoszb9u"/><path class="vhylgtbow"/><line x1="4" x2="20" y1="5.5" y2="5.5"/><path class="z7_2gimqy"/></g>`,
		"fallback": "nodo:money-transfer-x",
	});
}

export default Component;
