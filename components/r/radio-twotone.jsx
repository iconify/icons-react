import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zv6pamd2e.css';
import '../../css/p/pkg1cwb8e.css';
import '../../css/d/d83un4k1b.css';
import '../../css/u/uekdvv3cm.css';
import '../../css/z/zlo_7qb-n.css';
import '../../css/i/iexky0uqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zv6pamd2e"/><path class="pkg1cwb8e"/><path class="d83un4k1b"/><path class="uekdvv3cm"/><path class="zlo_7qb-n"/><path class="iexky0uqy"/></g>`,
		"fallback": "fmicon:radio-twotone",
	});
}

export default Component;
