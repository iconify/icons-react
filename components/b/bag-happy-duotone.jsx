import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k61ddubva.css';
import '../../css/b/byxl17b0q.css';
import '../../css/z/z049rcb3d.css';
import '../../css/p/pktanqbzd.css';
import '../../css/l/lhzvugbax.css';
import '../../css/r/rgca20bue.css';
import '../../css/s/snugoeayn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k61ddubva"/><path class="byxl17b0q"/></g><path class="z049rcb3d"/><path class="pktanqbzd"/><path class="lhzvugbax"/><path class="rgca20bue"/><path class="snugoeayn"/></g>`,
		"fallback": "fmicon:bag-happy-duotone",
	});
}

export default Component;
