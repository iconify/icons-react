import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/segu169pg.css';
import '../../css/d/dljpcebhm.css';
import '../../css/p/pq-9jpbfl.css';
import '../../css/d/dgbaumbuj.css';
import '../../css/p/pvs352big.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="segu169pg"/><path class="dljpcebhm"/><path class="pq-9jpbfl"/><path class="dgbaumbuj"/><path class="pvs352big"/></g>`,
		"fallback": "biskit:moon-fog",
	});
}

export default Component;
