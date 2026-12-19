import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nnasc_bvy.css';
import '../../css/k/k8h0f7qzm.css';
import '../../css/p/p6lppbbcu.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/q/qrwl1d4hg.css';
import '../../css/c/c3kup5bdr.css';
import '../../css/c/cfghjyrln.css';
import '../../css/u/uzb3zcbef.css';
import '../../css/f/foj5v3huq.css';
import '../../css/j/jvriegbps.css';
import '../../css/k/kmq7gzb7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nnasc_bvy"/><path class="k8h0f7qzm"/><path class="p6lppbbcu"/><g class="n52mgrb1s"><path class="qrwl1d4hg"/><path class="c3kup5bdr"/><path class="cfghjyrln"/><path class="uzb3zcbef"/><path class="foj5v3huq"/><path class="jvriegbps"/><path class="kmq7gzb7w"/></g></g>`,
		"fallback": "fmicon:qr-code-twotone",
	});
}

export default Component;
