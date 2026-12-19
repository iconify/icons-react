import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m1wq3nl-l.css';
import '../../css/a/aawvhjigq.css';
import '../../css/w/w2lzv1cok.css';
import '../../css/n/nb5xb_izv.css';
import '../../css/w/wfggsqb6w.css';
import '../../css/i/i6an359bj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m1wq3nl-l"/><path class="aawvhjigq"/><path class="w2lzv1cok"/><path class="nb5xb_izv"/><path class="wfggsqb6w"/><path class="i6an359bj"/></g>`,
		"fallback": "fmicon:bitcoin-convert-bold",
	});
}

export default Component;
