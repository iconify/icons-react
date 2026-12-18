import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f0f1dtpqa.css';
import '../../css/a/a3cy5d2vd.css';
import '../../css/d/d-bf1tbwp.css';
import '../../css/a/abn2_bc6t.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="3" y2="8"/><path class="f0f1dtpqa"/><line x1="21" x2="16" y1="12" y2="12"/><path class="a3cy5d2vd"/><line x1="12" x2="12" y1="21" y2="16"/><path class="d-bf1tbwp"/><line x1="3" x2="8" y1="12" y2="12"/><path class="abn2_bc6t"/><circle class="k5cuun4bu"/></g>`,
		"fallback": "nodo:arrows-to-center",
	});
}

export default Component;
