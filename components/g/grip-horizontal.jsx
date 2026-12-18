import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/a/a1bx2m2ps.css';
import '../../css/j/jlg3cxb_e.css';
import '../../css/z/zgp2shbpa.css';
import '../../css/y/yn3cqbc_m.css';
import '../../css/c/c--i5-bpj.css';
import '../../css/x/xxxm9nltj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="a1bx2m2ps"/><path class="jlg3cxb_e"/><path class="zgp2shbpa"/><path class="yn3cqbc_m"/><path class="c--i5-bpj"/><path class="xxxm9nltj"/></g>`,
		"fallback": "biskit:grip-horizontal",
	});
}

export default Component;
