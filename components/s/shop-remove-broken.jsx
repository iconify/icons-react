import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/an0t13brn.css';
import '../../css/e/ejkdk_bja.css';
import '../../css/h/hj8n042-z.css';
import '../../css/u/u2172kxkx.css';
import '../../css/b/bq790ga9b.css';
import '../../css/f/fsyqw2-an.css';
import '../../css/p/p1vfobw8h.css';
import '../../css/t/t330cabtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="an0t13brn"/><path class="ejkdk_bja"/><path class="hj8n042-z"/><path class="u2172kxkx"/><path class="bq790ga9b"/><path class="fsyqw2-an"/><path class="p1vfobw8h"/><path class="t330cabtp"/></g>`,
		"fallback": "fmicon:shop-remove-broken",
	});
}

export default Component;
