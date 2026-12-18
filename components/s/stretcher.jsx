import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ivt6-ilbn.css';
import '../../css/d/dmc53juxy.css';
import '../../css/c/c404t1u9v.css';
import '../../css/k/kcega6bek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ivt6-ilbn"/><line x1="7" x2="16.75" y1="11" y2="17.75"/><line x1="17" x2="7.25" y1="11" y2="17.75"/><circle class="dmc53juxy"/><circle class="c404t1u9v"/><path class="kcega6bek"/></g>`,
		"fallback": "nodo:stretcher",
	});
}

export default Component;
