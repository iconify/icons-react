import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w74d0s6mk.css';
import '../../css/n/nchx2lred.css';
import '../../css/e/ejisfvdhu.css';
import '../../css/q/q6in70von.css';
import '../../css/b/b0idj-b_h.css';
import '../../css/c/ckek09bbc.css';
import '../../css/b/bey4z-0zc.css';
import '../../css/m/m7jyv1bed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w74d0s6mk"/><path class="nchx2lred"/><path class="ejisfvdhu"/><path class="q6in70von"/><path class="b0idj-b_h"/><path class="ckek09bbc"/><path class="bey4z-0zc"/><path class="m7jyv1bed"/></g>`,
		"fallback": "fmicon:scan-barcode-broken",
	});
}

export default Component;
