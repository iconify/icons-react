import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nm-sxnb1h.css';
import '../../css/r/rlprbn65w.css';
import '../../css/z/zws2ybbus.css';
import '../../css/a/a7_2_ccsx.css';
import '../../css/m/mksls7o0y.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nm-sxnb1h"/><path class="rlprbn65w"/><path class="zws2ybbus"/><path class="a7_2_ccsx"/><path class="mksls7o0y"/>`,
		"fallback": "selfhst:endoflife-date",
	});
}

export default Component;
