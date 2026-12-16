import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kgultr7in.css';
import '../../css/n/n4dw0zbba.css';
import '../../css/k/kgcqukbvq.css';
import '../../css/w/wvem7ybqi.css';
import '../../css/s/sf3sp1knk.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="kgultr7in"/><path class="n4dw0zbba"/><path class="kgcqukbvq wm-shine"/><path class="wm-k wvem7ybqi"/><path class="sf3sp1knk wm-a"/><path class="w49ngccqq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:laddoo",
	});
}

export default Component;
