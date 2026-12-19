import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtv-cmxuc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/z/z_pmqpftd.css';
import '../../css/l/l_n39mbhw.css';
import '../../css/u/u88txmbwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jtv-cmxuc"/><g class="n52mgrb1s"><path class="z_pmqpftd"/><path class="l_n39mbhw"/></g><path class="u88txmbwk"/></g>`,
		"fallback": "fmicon:search-zoom-in-twotone",
	});
}

export default Component;
