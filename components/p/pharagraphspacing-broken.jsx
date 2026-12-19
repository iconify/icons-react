import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pga01nzer.css';
import '../../css/l/l7bia5acn.css';
import '../../css/k/kezfg980g.css';
import '../../css/r/rs9qrdbuf.css';
import '../../css/u/ukz4n9brf.css';
import '../../css/q/q9z8d2b3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pga01nzer"/><path class="l7bia5acn"/><path class="kezfg980g"/><path class="rs9qrdbuf"/><path class="ukz4n9brf"/><path class="q9z8d2b3l"/></g>`,
		"fallback": "fmicon:pharagraphspacing-broken",
	});
}

export default Component;
