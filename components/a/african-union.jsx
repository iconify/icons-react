import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/y/ywlqk53zr.css';
import '../../css/y/yhl9hsbie.css';
import '../../css/t/tvm5jpw0p.css';
import '../../css/p/p1051-bhm.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="ywlqk53zr"/><path class="yhl9hsbie"/><path class="tvm5jpw0p"/><path class="p1051-bhm"/></g>`,
		"fallback": "circle-flags:african-union",
	});
}

export default Component;
