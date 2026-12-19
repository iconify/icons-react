import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bcpmv1bcj.css';
import '../../css/n/n3dy4vowi.css';
import '../../css/s/sc28db53u.css';
import '../../css/v/vnh4agwvn.css';
import '../../css/a/akyzlcbtl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bcpmv1bcj"/><path class="n3dy4vowi"/><path class="sc28db53u"/><path class="vnh4agwvn"/><path class="akyzlcbtl"/></g>`,
		"fallback": "fmicon:ram-2-bulk",
	});
}

export default Component;
