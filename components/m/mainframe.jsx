import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dau6xu-gm.css';
import '../../css/t/tupdm_sez.css';
import '../../css/f/f23fdcchj.css';
import '../../css/q/qbl2kyy6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dau6xu-gm"/><line x1="12" x2="12" y1="3" y2="21"/><circle class="tupdm_sez"/><circle class="f23fdcchj"/><line x1="15" x2="18" y1="7.75" y2="7.75"/><line x1="15" x2="18" y1="12" y2="12"/><circle class="qbl2kyy6i"/></g>`,
		"fallback": "nodo:mainframe",
	});
}

export default Component;
