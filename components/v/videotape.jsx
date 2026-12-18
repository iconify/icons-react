import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_b-v7bhy.css';
import '../../css/l/l7xcg_b_b.css';
import '../../css/b/bg-itefkk.css';
import '../../css/w/wbxegabyb.css';
import '../../css/x/xno224b9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h_b-v7bhy"/><path class="l7xcg_b_b"/><line x1="17.75" x2="21.25" y1="10" y2="6.5"/><rect class="bg-itefkk"/><circle class="wbxegabyb"/><circle class="xno224b9a"/></g>`,
		"fallback": "nodo:videotape",
	});
}

export default Component;
