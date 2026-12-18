import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mmj-p_m7v.css';
import '../../css/n/n9w0e9bpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mmj-p_m7v"/><path class="n9w0e9bpe"/></g>`,
		"fallback": "nodo:standby",
	});
}

export default Component;
