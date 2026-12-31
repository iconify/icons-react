import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/g/g_iyx94qa.css';
import '../../css/f/f2vt81t1h.css';
import '../../css/r/rope6knep.css';
import '../../css/f/fgchh57zh.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="g_iyx94qa"/><path class="f2vt81t1h"/><path class="rope6knep"/><path class="fgchh57zh"/></g>`,
		"fallback": "circle-flags:nordic-council",
	});
}

export default Component;
