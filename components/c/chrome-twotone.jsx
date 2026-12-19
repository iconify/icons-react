import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/w/we_qcx-bt.css';
import '../../css/r/ri2porsgb.css';
import '../../css/p/pmwa3jbiz.css';
import '../../css/v/vmxi3sboh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ciskmib3d"/><g class="n52mgrb1s"><path class="we_qcx-bt"/><path class="ri2porsgb"/><path class="pmwa3jbiz"/><path class="vmxi3sboh"/></g></g>`,
		"fallback": "fmicon:chrome-twotone",
	});
}

export default Component;
