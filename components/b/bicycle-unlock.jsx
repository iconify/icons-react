import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skrtrwb5f.css';
import '../../css/j/j0bgkbcih.css';
import '../../css/x/xc69u6dvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="skrtrwb5f"/><path class="j0bgkbcih"/><line x1="7" x2="9.75" y1="6.75" y2="6.75"/><line x1="13" x2="15.75" y1="6.75" y2="6.75"/><path class="xc69u6dvh"/></g>`,
		"fallback": "nodo:bicycle-unlock",
	});
}

export default Component;
