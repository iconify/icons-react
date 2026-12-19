import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n5c353b-c.css';
import '../../css/n/nvxi3vgia.css';
import '../../css/v/vak2aohpx.css';
import '../../css/r/rzlz5sbjy.css';
import '../../css/o/owl7jcbay.css';
import '../../css/c/c2pnt8b7s.css';
import '../../css/m/m3ctaib0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="n5c353b-c"/><path class="nvxi3vgia"/><path class="vak2aohpx"/><path class="rzlz5sbjy"/><path class="owl7jcbay"/><path class="c2pnt8b7s"/><path class="m3ctaib0g"/></g>`,
		"fallback": "fmicon:box-2-essetional-bold",
	});
}

export default Component;
