import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/ses6t_kux.css';
import '../../css/d/dej2v_bvv.css';
import '../../css/m/mtsvnybvs.css';
import '../../css/e/e0f6xccsq.css';
import '../../css/r/rv1d9jvew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ses6t_kux"/><path class="dej2v_bvv"/><path class="mtsvnybvs"/><path class="e0f6xccsq"/><path class="rv1d9jvew"/></g>`,
		"fallback": "kubai-line:shower",
	});
}

export default Component;
