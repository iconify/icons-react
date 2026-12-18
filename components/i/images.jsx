import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adqxhqbvn.css';
import '../../css/o/oue1k6bjx.css';
import '../../css/m/mu61up4vf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="adqxhqbvn"/><path class="oue1k6bjx"/><circle class="mu61up4vf"/></g>`,
		"fallback": "nodo:images",
	});
}

export default Component;
