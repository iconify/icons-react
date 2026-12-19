import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/syq4fbb0v.css';
import '../../css/f/fd6cg_bri.css';
import '../../css/r/rsdzggbiw.css';
import '../../css/q/q7yqsqwho.css';
import '../../css/a/a72gx39ss.css';
import '../../css/y/yu0qlfvqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="syq4fbb0v"/><path class="fd6cg_bri"/><path class="rsdzggbiw"/><path class="q7yqsqwho"/><path class="a72gx39ss"/><path class="yu0qlfvqy"/></g>`,
		"fallback": "fmicon:share-broken",
	});
}

export default Component;
