import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e6s9mk78y.css';
import '../../css/y/yaz21tltk.css';
import '../../css/h/hzi68llvv.css';
import '../../css/v/vxlv_cchq.css';
import '../../css/y/yvwbi-etd.css';
import '../../css/a/ayr--cbaw.css';
import '../../css/r/r7ze_tbyj.css';
import '../../css/m/mh25sccbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e6s9mk78y"/><path class="yaz21tltk"/><path class="hzi68llvv"/><path class="vxlv_cchq"/><path class="yvwbi-etd"/><path class="ayr--cbaw"/><path class="r7ze_tbyj"/><path class="mh25sccbi"/></g>`,
		"fallback": "kineticons:waves-arrow-up-duotone",
	});
}

export default Component;
