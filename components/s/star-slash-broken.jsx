import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iivml9oim.css';
import '../../css/i/inacqfj2o.css';
import '../../css/g/gmlmflb1q.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iivml9oim"/><path class="inacqfj2o"/><path class="gmlmflb1q"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:star-slash-broken",
	});
}

export default Component;
