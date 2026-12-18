import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l50y_cbny.css';
import '../../css/i/ivhie7vkf.css';
import '../../css/k/kpzro3b_i.css';
import '../../css/k/kguhljb7w.css';
import '../../css/y/ypcry0bci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="l50y_cbny"/><circle class="ivhie7vkf"/><path class="kpzro3b_i"/><line x1="5.5" x2="9.25" y1="17" y2="14.5"/><line x1="18.5" x2="15.75" y1="17" y2="7.5"/><line x1="14.5" x2="17" y1="7.5" y2="7.5"/><circle class="kguhljb7w"/><circle class="ypcry0bci"/></g>`,
		"fallback": "nodo:motorcycle",
	});
}

export default Component;
