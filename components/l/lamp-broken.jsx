import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gkjaacbio.css';
import '../../css/d/dza1onb6k.css';
import '../../css/s/segu169pg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gkjaacbio"/><path class="dza1onb6k"/><path class="segu169pg"/></g>`,
		"fallback": "fmicon:lamp-broken",
	});
}

export default Component;
