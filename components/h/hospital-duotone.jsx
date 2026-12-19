import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/h5ya-fu3h.css';
import '../../css/e/exvhpqbza.css';
import '../../css/x/xgchl40vm.css';
import '../../css/t/tkbb1pbqv.css';
import '../../css/h/h5cdxkjgp.css';
import '../../css/x/x3b-iwbod.css';
import '../../css/v/v4pj49bvh.css';
import '../../css/y/yka5slbnf.css';
import '../../css/v/vruvqdbwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="h5ya-fu3h"/><path class="exvhpqbza"/><path class="xgchl40vm"/><path class="tkbb1pbqv"/></g><path class="h5cdxkjgp"/><path class="x3b-iwbod"/><path class="v4pj49bvh"/><path class="yka5slbnf"/><path class="vruvqdbwz"/></g>`,
		"fallback": "fmicon:hospital-duotone",
	});
}

export default Component;
