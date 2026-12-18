import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdgd1cbra.css';
import '../../css/i/ibeu5lbrb.css';
import '../../css/q/qdtlovbab.css';
import '../../css/a/ar6c47b9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fdgd1cbra"/><rect class="ibeu5lbrb"/><path class="qdtlovbab"/><circle class="ar6c47b9l"/></g>`,
		"fallback": "nodo:jewelry-box",
	});
}

export default Component;
