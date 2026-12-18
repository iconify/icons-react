import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a1szwxs1m.css';
import '../../css/i/i7a7qfbaz.css';
import '../../css/i/i8v8nmcqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a1szwxs1m"/><path class="i7a7qfbaz"/><path class="i8v8nmcqo"/></g>`,
		"fallback": "nodo:air-recirculation",
	});
}

export default Component;
