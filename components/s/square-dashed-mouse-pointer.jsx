import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/co79zmb3x.css';
import '../../css/y/y-k6yzpar.css';
import '../../css/i/iph36hbca.css';
import '../../css/m/mw4y89rof.css';
import '../../css/o/olqtqvbre.css';
import '../../css/i/ikrmccbqc.css';
import '../../css/i/itnd5pb1v.css';
import '../../css/t/tlykr3b5n.css';
import '../../css/y/yxa0qjbyv.css';
import '../../css/t/tm_fhdcmw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="co79zmb3x"/><path class="y-k6yzpar"/><path class="iph36hbca"/><path class="mw4y89rof"/><path class="olqtqvbre"/><path class="ikrmccbqc"/><path class="itnd5pb1v"/><path class="tlykr3b5n"/><path class="yxa0qjbyv"/><path class="tm_fhdcmw"/></g>`,
		"fallback": "matita:square-dashed-mouse-pointer",
	});
}

export default Component;
