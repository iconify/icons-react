import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dbhn0gb5d.css';
import '../../css/x/x_f-76b_c.css';
import '../../css/v/vregplb1p.css';
import '../../css/z/zwudznxbz.css';
import '../../css/f/f8wkbybjm.css';
import '../../css/m/meg8w3cng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dbhn0gb5d"/><path class="x_f-76b_c"/><path class="vregplb1p"/><path class="zwudznxbz"/><path class="f8wkbybjm"/><path class="meg8w3cng"/></g>`,
		"fallback": "biskit:candlesticks-vertical",
	});
}

export default Component;
