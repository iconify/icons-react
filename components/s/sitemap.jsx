import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rxyste3cf.css';
import '../../css/y/yi2544wrr.css';
import '../../css/i/iyq6g7bzd.css';
import '../../css/d/dka0dib0b.css';
import '../../css/g/g-9y3pbyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rxyste3cf"/><rect class="yi2544wrr"/><rect class="iyq6g7bzd"/><rect class="dka0dib0b"/><line x1="12" x2="12" y1="8" y2="16"/><path class="g-9y3pbyo"/></g>`,
		"fallback": "nodo:sitemap",
	});
}

export default Component;
