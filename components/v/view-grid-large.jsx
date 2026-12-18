import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_dm_gbvt.css';
import '../../css/q/qqsvnebuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="u_dm_gbvt"/><rect class="qqsvnebuz"/><line x1="3.5" x2="8" y1="19.5" y2="19.5"/><line x1="14.25" x2="18.75" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:view-grid-large",
	});
}

export default Component;
