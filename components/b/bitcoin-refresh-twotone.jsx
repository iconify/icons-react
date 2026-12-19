import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-1w7543d.css';
import '../../css/q/qcd3wcbsw.css';
import '../../css/k/khf9vccak.css';
import '../../css/d/dj4zz3bga.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/i/iowvpphnd.css';
import '../../css/o/oex9ekb4c.css';
import '../../css/c/cnqaoccqc.css';
import '../../css/n/n7y6kitga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w-1w7543d"/><path class="qcd3wcbsw"/><path class="khf9vccak"/><path class="dj4zz3bga"/><g class="fj-6xh4wb"><path class="iowvpphnd"/><path class="oex9ekb4c"/><path class="cnqaoccqc"/><path class="n7y6kitga"/></g></g>`,
		"fallback": "fmicon:bitcoin-refresh-twotone",
	});
}

export default Component;
