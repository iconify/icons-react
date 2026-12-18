import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w33cskbxl.css';
import '../../css/y/y-8o8cc0a.css';
import '../../css/j/jfs6e6bcb.css';
import '../../css/m/mieitetne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w33cskbxl"/><path class="y-8o8cc0a"/><rect class="jfs6e6bcb"/><path class="mieitetne"/></g>`,
		"fallback": "nodo:ev-station-search",
	});
}

export default Component;
