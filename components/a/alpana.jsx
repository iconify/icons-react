import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wcquswb9b.css';
import '../../css/p/pmwcfib3j.css';
import '../../css/l/lzdn9eb4f.css';
import '../../css/b/bsethpbpt.css';
import '../../css/l/lhlcvjhlf.css';
import '../../css/c/c_p41-kpc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wcquswb9b"/><path class="pmwcfib3j wm-shine"/><path class="lzdn9eb4f wm-k"/><path class="bsethpbpt wm-k"/><path class="lhlcvjhlf"/><path class="c_p41-kpc wm-a"/></g>`,
		"fallback": "withicons-kawaii:alpana",
	});
}

export default Component;
