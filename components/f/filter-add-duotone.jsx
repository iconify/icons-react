import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/nudryc4gl.css';
import '../../css/k/kuw785wpj.css';
import '../../css/j/jzqbpe9bl.css';
import '../../css/g/gp4soobjz.css';
import '../../css/y/yqnss9bzn.css';
import '../../css/o/oqv79nb-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="nudryc4gl"/><path class="kuw785wpj"/></g><path class="jzqbpe9bl"/><path class="gp4soobjz"/><path class="yqnss9bzn"/><path class="oqv79nb-j"/></g>`,
		"fallback": "fmicon:filter-add-duotone",
	});
}

export default Component;
