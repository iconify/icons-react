import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrdcgcu4a.css';
import '../../css/n/np5-m8bdl.css';
import '../../css/k/km8emob2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wrdcgcu4a"/><rect class="np5-m8bdl"/><circle class="km8emob2x"/></g>`,
		"fallback": "nodo:binder",
	});
}

export default Component;
