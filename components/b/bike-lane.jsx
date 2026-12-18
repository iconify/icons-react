import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/io4o-b4dc.css';
import '../../css/a/aje9wub-b.css';
import '../../css/m/mzavoqbwb.css';
import '../../css/n/nald6yhvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="2.75" x2="2.75" y1="2.75" y2="21.25"/><line x1="21.25" x2="21.25" y1="2.75" y2="21.25"/><circle class="io4o-b4dc"/><circle class="aje9wub-b"/><path class="mzavoqbwb"/><line x1="10" x2="9.25" y1="13" y2="11"/><line x1="16.5" x2="14.5" y1="17.5" y2="11"/><line x1="8.25" x2="10.25" y1="11" y2="11"/><line x1="13.5" x2="15.5" y1="11" y2="11"/><path class="nald6yhvs"/><line x1="12" x2="12" y1="3" y2="8"/></g>`,
		"fallback": "nodo:bike-lane",
	});
}

export default Component;
