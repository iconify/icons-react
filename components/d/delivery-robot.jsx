import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ypx5o4bek.css';
import '../../css/h/hx-rxnbzw.css';
import '../../css/m/m7thmobns.css';
import '../../css/e/ewvncyb2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ypx5o4bek"/><line x1="9" x2="15" y1="18.5" y2="18.5"/><circle class="hx-rxnbzw"/><circle class="m7thmobns"/><line x1="3" x2="21" y1="12" y2="12"/><path class="ewvncyb2b"/></g>`,
		"fallback": "nodo:delivery-robot",
	});
}

export default Component;
