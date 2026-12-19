import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_oov6bpr.css';
import '../../css/y/yaow4nr9r.css';
import '../../css/o/otx7yab-f.css';
import '../../css/h/h1d5fac5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l_oov6bpr"/><path class="yaow4nr9r"/><path class="otx7yab-f"/><path class="h1d5fac5i"/></g>`,
		"fallback": "fmicon:sagittarius-broken",
	});
}

export default Component;
