import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/cw60nqfkw.css';
import '../../css/b/bqtaa_a1v.css';
import '../../css/x/xotjt4big.css';
import '../../css/r/r1i6qj3yh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="cw60nqfkw"/><path class="bqtaa_a1v wm-k"/><path class="wm-k xotjt4big"/><path class="r1i6qj3yh wm-a"/></g>`,
		"fallback": "withicons:tractor-sketch",
	});
}

export default Component;
