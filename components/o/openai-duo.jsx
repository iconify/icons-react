import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pkl5i5bgt.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kbmt9ybyj.css';
import '../../css/c/csdh7p18a.css';
import '../../css/x/xh6-lya6b.css';
import '../../css/q/qscmn_b2z.css';
import '../../css/w/wzzm2ubfn.css';
import '../../css/d/d8dznzbyw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pkl5i5bgt secondary"/><g class="dt0cm9dhy primary"><path class="kbmt9ybyj"/><path class="csdh7p18a"/><path class="xh6-lya6b"/><path class="qscmn_b2z"/><path class="wzzm2ubfn"/><path class="d8dznzbyw"/></g>`,
		"fallback": "iconaut:openai-duo",
	});
}

export default Component;
