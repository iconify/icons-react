import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/ve3frms4p.css';
import '../../css/d/dud2yt8aa.css';
import '../../css/w/wds4duy3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ve3frms4p"/><path class="dud2yt8aa"/><line x1="3" x2="18" y1="20.75" y2="20.75"/><line x1="10.5" x2="10.5" y1="9" y2="6.25"/><rect class="wds4duy3d"/></g>`,
		"fallback": "nodo:tea",
	});
}

export default Component;
