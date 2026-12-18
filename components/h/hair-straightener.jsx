import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/clwqk5bkm.css';
import '../../css/f/feuzsibfy.css';
import '../../css/d/d25g42b8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="clwqk5bkm"/><path class="feuzsibfy"/><circle class="d25g42b8f"/><line x1="7.93" x2="9.75" y1="10.55" y2="10"/><line x1="16.07" x2="14.25" y1="10.55" y2="10"/></g>`,
		"fallback": "nodo:hair-straightener",
	});
}

export default Component;
