import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r3cij7m2u.css';
import '../../css/a/acgd7tj4s.css';
import '../../css/m/mnhy26b1p.css';
import '../../css/m/mvran-etg.css';
import '../../css/x/x96j3_jly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r3cij7m2u"/><rect class="acgd7tj4s"/><rect class="mnhy26b1p"/><path class="mvran-etg"/><rect class="x96j3_jly"/></g>`,
		"fallback": "nodo:headset",
	});
}

export default Component;
