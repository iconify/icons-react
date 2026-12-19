import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ao9up9b5s.css';
import '../../css/p/p91z6ib7j.css';
import '../../css/e/es-8kebbr.css';
import '../../css/x/xbmabko5p.css';
import '../../css/r/rra49seoe.css';
import '../../css/x/xzg5c16xf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ao9up9b5s"/><path class="p91z6ib7j"/><path class="es-8kebbr"/><path class="xbmabko5p"/><path class="rra49seoe"/><path class="xzg5c16xf"/></g>`,
		"fallback": "fmicon:wallet-minus-broken",
	});
}

export default Component;
