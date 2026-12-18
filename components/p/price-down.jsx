import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_n-rxbsw.css';
import '../../css/u/uggkmvb5m.css';
import '../../css/k/ke8sj2bfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a_n-rxbsw"/><circle class="uggkmvb5m"/><line x1="12" x2="12" y1="12" y2="18.5"/><path class="ke8sj2bfo"/></g>`,
		"fallback": "nodo:price-down",
	});
}

export default Component;
