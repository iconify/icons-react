import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f_362pbxn.css';
import '../../css/t/t_xq5lbin.css';
import '../../css/e/e5gyttb1a.css';
import '../../css/u/uk7jj4bdp.css';
import '../../css/l/lru78wbkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="f_362pbxn"/><path class="t_xq5lbin"/><circle class="e5gyttb1a"/><circle class="uk7jj4bdp"/><path class="lru78wbkb"/></g>`,
		"fallback": "nodo:monkey",
	});
}

export default Component;
