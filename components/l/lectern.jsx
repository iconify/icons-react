import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rb11tbdgv.css';
import '../../css/a/a_tm2cbqy.css';
import '../../css/i/ikxt0bcfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rb11tbdgv"/><line x1="6" x2="18" y1="20.5" y2="20.5"/><path class="a_tm2cbqy"/><circle class="ikxt0bcfk"/></g>`,
		"fallback": "nodo:lectern",
	});
}

export default Component;
