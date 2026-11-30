import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/q/q_amueb4c.css';
import '../../css/x/xla_on4cz.css';
import '../../css/c/cxo3dxbic.css';
import '../../css/s/s_o1vuatk.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGTfvMRzoj" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q_amueb4c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xla_on4cz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cxo3dxbic"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s_o1vuatk"/></g></mask><rect mask="url(#SVGTfvMRzoj)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:utensils-crossed-filled",
	});
}

export default Component;
