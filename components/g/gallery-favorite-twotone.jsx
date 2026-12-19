import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s__8w9brr.css';
import '../../css/t/tk1fo6bip.css';
import '../../css/l/lhcbsgb-m.css';
import '../../css/c/cq74ffb6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s__8w9brr"/><path class="tk1fo6bip"/><path class="lhcbsgb-m"/><path class="cq74ffb6s"/></g>`,
		"fallback": "fmicon:gallery-favorite-twotone",
	});
}

export default Component;
