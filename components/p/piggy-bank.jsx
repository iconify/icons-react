import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/slq55abfo.css';
import '../../css/q/qhczgeh0d.css';
import '../../css/q/qftqa5jul.css';
import '../../css/u/upv9nlb5d.css';
import '../../css/s/s_7zs2b-o.css';
import '../../css/n/nrlc0rbro.css';
import '../../css/c/ckvifdqrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="slq55abfo"/><path class="qhczgeh0d"/><path class="qftqa5jul"/><path class="upv9nlb5d"/><path class="s_7zs2b-o"/><path class="nrlc0rbro"/><path class="ckvifdqrv"/></g>`,
		"fallback": "matita:piggy-bank",
	});
}

export default Component;
