import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wvo7txbkg.css';
import '../../css/k/kzfgoxbwe.css';
import '../../css/f/fc05a-b1a.css';
import '../../css/x/xmxgg-c-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wvo7txbkg"/><path class="kzfgoxbwe"/><path class="fc05a-b1a"/><path class="xmxgg-c-p"/></g>`,
		"fallback": "fmicon:more-circle-twotone",
	});
}

export default Component;
