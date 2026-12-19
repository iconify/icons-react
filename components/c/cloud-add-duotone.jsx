import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zlnn6zknk.css';
import '../../css/w/wbr2qelaa.css';
import '../../css/h/hv75ujysl.css';
import '../../css/n/n7qyavblh.css';
import '../../css/y/yde-4wbqq.css';
import '../../css/f/fpp_xbbgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zlnn6zknk"/><path class="wbr2qelaa"/></g><path class="hv75ujysl"/><path class="n7qyavblh"/><path class="yde-4wbqq"/><path class="fpp_xbbgw"/></g>`,
		"fallback": "fmicon:cloud-add-duotone",
	});
}

export default Component;
