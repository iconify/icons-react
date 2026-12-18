import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m26jjjafv.css';
import '../../css/e/edx5vpb5b.css';
import '../../css/f/fsbgzxbis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="m26jjjafv"/><line x1="5.6" x2="9" y1="18.4" y2="15"/><line x1="15" x2="18.4" y1="9" y2="5.6"/><circle class="edx5vpb5b"/><circle class="fsbgzxbis"/></g>`,
		"fallback": "nodo:anchor-point",
	});
}

export default Component;
