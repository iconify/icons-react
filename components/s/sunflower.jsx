import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wr5tnrb-a.css';
import '../../css/z/zls1_oujj.css';
import '../../css/p/pqf_ktbjb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wr5tnrb-a"/><circle class="zls1_oujj"/><line x1="12" x2="12" y1="15.5" y2="21"/><path class="pqf_ktbjb"/></g>`,
		"fallback": "nodo:sunflower",
	});
}

export default Component;
