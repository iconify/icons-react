import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rhn4zcrae.css';
import '../../css/w/wmht2jbmu.css';
import '../../css/j/jphfxrbef.css';
import '../../css/k/kxq4qqb2u.css';
import '../../css/x/xlryadbwv.css';
import '../../css/p/p-oynpbed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rhn4zcrae"/><path class="wmht2jbmu"/><path class="jphfxrbef"/><path class="kxq4qqb2u"/><path class="xlryadbwv"/><path class="p-oynpbed"/></g>`,
		"fallback": "biskit:address-book",
	});
}

export default Component;
