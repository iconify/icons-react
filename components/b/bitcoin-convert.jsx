import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/drw5esgth.css';
import '../../css/i/i1hv5gbts.css';
import '../../css/b/b8uz8ji2u.css';
import '../../css/y/y5l49mb2y.css';
import '../../css/u/ut9-2ub9b.css';
import '../../css/f/ffj52ebhb.css';
import '../../css/p/pa135qb4u.css';
import '../../css/n/nyg6hrbph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="drw5esgth"/><path class="i1hv5gbts"/><path class="b8uz8ji2u"/><path class="y5l49mb2y"/><path class="ut9-2ub9b"/><path class="ffj52ebhb"/><path class="pa135qb4u"/><path class="nyg6hrbph"/></g>`,
		"fallback": "fmicon:bitcoin-convert",
	});
}

export default Component;
