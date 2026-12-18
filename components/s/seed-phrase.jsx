import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/t/t9_kw99ww.css';
import '../../css/d/d33deu2za.css';
import '../../css/n/nkgvhibxy.css';
import '../../css/z/zhy19g5qh.css';
import '../../css/t/twhr9657s.css';
import '../../css/m/mq3a839rv.css';
import '../../css/h/hxaw6_bpo.css';
import '../../css/b/b4455mb5o.css';
import '../../css/i/iul10xbzt.css';
import '../../css/e/e14ld_xfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="t9_kw99ww"/><path class="d33deu2za"/><path class="nkgvhibxy"/><path class="zhy19g5qh"/><path class="twhr9657s"/><path class="mq3a839rv"/><path class="hxaw6_bpo"/><path class="b4455mb5o"/><path class="iul10xbzt"/><path class="e14ld_xfh"/></g>`,
		"fallback": "biskit:seed-phrase",
	});
}

export default Component;
