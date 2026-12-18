import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t117lrb0w.css';
import '../../css/c/cfxjg5bht.css';
import '../../css/k/kph2xdbqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t117lrb0w"/><circle class="cfxjg5bht"/><path class="kph2xdbqx"/></g>`,
		"fallback": "nodo:laser-level",
	});
}

export default Component;
