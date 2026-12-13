import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h6jb1uwrv.css';
import '../../css/e/ebuc5i5pi.css';
import '../../css/q/qc_hc2b-s.css';
import '../../css/o/opvhqwb8d.css';
import '../../css/u/urc8lzvky.css';
import '../../css/a/att3z179q.css';
import '../../css/f/fsnc8k2xx.css';
import '../../css/s/swcrevu9y.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h6jb1uwrv"/><path class="ebuc5i5pi"/><path class="qc_hc2b-s"/><path class="opvhqwb8d"/><path class="urc8lzvky"/><path class="att3z179q"/><path class="fsnc8k2xx"/><path class="swcrevu9y"/>`,
		"fallback": "devicon:xarray",
	});
}

export default Component;
