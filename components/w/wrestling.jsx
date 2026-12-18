import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gv9bzpn1y.css';
import '../../css/q/qeagblzyp.css';
import '../../css/a/arxkfd95z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="gv9bzpn1y"/><circle class="qeagblzyp"/><path class="arxkfd95z"/></g>`,
		"fallback": "nodo:wrestling",
	});
}

export default Component;
