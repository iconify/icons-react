import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xhyw1nbgo.css';
import '../../css/z/zohtb8n2v.css';
import '../../css/z/z-jkz1bgd.css';
import '../../css/h/h78l9yg7f.css';
import '../../css/q/q9b3n1ktm.css';
import '../../css/d/djul8m-pv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xhyw1nbgo"/><path class="zohtb8n2v"/><path class="z-jkz1bgd"/><path class="h78l9yg7f"/><path class="q9b3n1ktm"/><path class="djul8m-pv"/></g>`,
		"fallback": "fmicon:document-previous-broken",
	});
}

export default Component;
