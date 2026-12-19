import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hrj-_jxvv.css';
import '../../css/p/pga01nzer.css';
import '../../css/l/l7bia5acn.css';
import '../../css/k/kezfg980g.css';
import '../../css/r/rs9qrdbuf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hrj-_jxvv"/><path class="pga01nzer"/><path class="l7bia5acn"/><path class="kezfg980g"/><path class="rs9qrdbuf"/></g>`,
		"fallback": "fmicon:pharagraphspacing",
	});
}

export default Component;
