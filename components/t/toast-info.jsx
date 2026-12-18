import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l97hzrb6w.css';
import '../../css/s/srrnr5zyi.css';
import '../../css/z/zbhj79-av.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l97hzrb6w"/><circle class="srrnr5zyi"/><line x1="11.5" x2="18" y1="10.25" y2="10.25"/><path class="zbhj79-av"/></g>`,
		"fallback": "nodo:toast-info",
	});
}

export default Component;
