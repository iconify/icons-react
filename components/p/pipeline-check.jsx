import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o86n0_rfj.css';
import '../../css/l/lfiuj7b9t.css';
import '../../css/h/hu263obsw.css';
import '../../css/i/ifxgvbizo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="o86n0_rfj"/><rect class="lfiuj7b9t"/><rect class="hu263obsw"/><line x1="9" x2="15" y1="6" y2="6"/><path class="ifxgvbizo"/></g>`,
		"fallback": "nodo:pipeline-check",
	});
}

export default Component;
