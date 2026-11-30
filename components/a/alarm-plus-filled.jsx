import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/wjkhyxbjo.css';
import '../../css/o/oo8_nzb5m.css';
import '../../css/k/k5mcwebnp.css';
import '../../css/m/myoj70bdr.css';
import '../../css/b/b-55uvbdp.css';
import '../../css/k/kfu89acrg.css';
import '../../css/i/ibn-7ebng.css';
import '../../css/z/z3p423zpv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGIsnrvbEr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="wjkhyxbjo"/><path class="oo8_nzb5m"/></mask><g mask="url(#SVGIsnrvbEr)"><path class="k5mcwebnp"/><path class="myoj70bdr"/></g><path class="b-55uvbdp"/><path class="kfu89acrg"/><path class="ibn-7ebng"/><path class="z3p423zpv"/></g>`,
		"fallback": "kineticons:alarm-plus-filled",
	});
}

export default Component;
