import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v1g62jxfc.css';
import '../../css/v/v3rcyac4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v1g62jxfc"/><line x1="8" x2="8" y1="7.5" y2="10"/><line x1="18.5" x2="18.5" y1="5.5" y2="18.5"/><path class="v3rcyac4s"/></g>`,
		"fallback": "nodo:mouse-scroll",
	});
}

export default Component;
