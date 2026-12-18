import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kmymdibie.css';
import '../../css/x/xfqskubyo.css';
import '../../css/a/agkmg5rxf.css';
import '../../css/i/ie0yr-bkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="kmymdibie"/><path class="xfqskubyo"/><circle class="agkmg5rxf"/><circle class="ie0yr-bkh"/></g>`,
		"fallback": "nodo:shot-put",
	});
}

export default Component;
