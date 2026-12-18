import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x0xfgh35x.css';
import '../../css/k/kf5glrbvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x0xfgh35x"/><rect class="kf5glrbvd"/></g>`,
		"fallback": "nodo:treasure-chest",
	});
}

export default Component;
