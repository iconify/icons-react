import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wqwar8b3d.css';
import '../../css/n/nfbmwlajq.css';
import '../../css/h/hsqxze55s.css';
import '../../css/y/yc6c2iaao.css';
import '../../css/q/qztc20kzi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wqwar8b3d"/><path class="nfbmwlajq"/><path class="hsqxze55s"/><path class="yc6c2iaao"/><path class="qztc20kzi"/></g>`,
		"fallback": "kubai-line:spray-can",
	});
}

export default Component;
