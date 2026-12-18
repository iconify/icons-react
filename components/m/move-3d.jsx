import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gmstibmbn.css';
import '../../css/o/o9j6z4ber.css';
import '../../css/d/dg2jbhbvr.css';
import '../../css/a/av_ows-9h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="gmstibmbn"/><line x1="12" x2="12" y1="11.25" y2="3.25"/><path class="o9j6z4ber"/><line x1="10.4" x2="4.25" y1="15.1" y2="20.75"/><path class="dg2jbhbvr"/><line x1="13.6" x2="19.75" y1="15.1" y2="20.75"/><path class="av_ows-9h"/></g>`,
		"fallback": "nodo:move-3d",
	});
}

export default Component;
