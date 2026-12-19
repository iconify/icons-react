import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s6ma82b6i.css';
import '../../css/o/ot6ztycrl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="s6ma82b6i"/><path class="ot6ztycrl"/></g>`,
		"fallback": "siunta:dimensions",
	});
}

export default Component;
