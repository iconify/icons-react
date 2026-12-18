import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ad9pmiw-o.css';
import '../../css/c/cljtplxzd.css';
import '../../css/b/befrb5cvt.css';
import '../../css/p/p0jp7-bvc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ad9pmiw-o"/><path class="cljtplxzd"/><line x1="2.75" x2="4" y1="17.5" y2="17.5"/><line x1="8" x2="9.25" y1="17.5" y2="17.5"/><circle class="befrb5cvt"/><circle class="p0jp7-bvc"/><line x1="13.75" x2="14.75" y1="13.75" y2="13.75"/></g>`,
		"fallback": "nodo:semi-truck",
	});
}

export default Component;
