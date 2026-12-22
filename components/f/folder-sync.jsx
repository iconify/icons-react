import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/lwgmevkik.css';
import '../../css/e/epf8p2-lo.css';
import '../../css/g/g9e14ibqj.css';
import '../../css/n/nji7z6bau.css';
import '../../css/m/mapwe3blp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="lwgmevkik"/><path class="epf8p2-lo"/><path class="g9e14ibqj"/><path class="nji7z6bau"/><path class="mapwe3blp"/></g>`,
		"fallback": "matita:folder-sync",
	});
}

export default Component;
