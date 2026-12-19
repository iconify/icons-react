import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r1po_qb0d.css';
import '../../css/a/a5m1x5zcf.css';
import '../../css/k/kdrjzy32d.css';
import '../../css/s/sna-6lbbl.css';
import '../../css/u/utyxm_b3d.css';
import '../../css/g/g-di4oeew.css';
import '../../css/g/gabttabrk.css';
import '../../css/h/hg51lubow.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r1po_qb0d"/><path class="a5m1x5zcf"/><path class="kdrjzy32d"/><path class="sna-6lbbl"/><path class="utyxm_b3d"/><path class="g-di4oeew"/><path class="gabttabrk"/><path class="hg51lubow"/>`,
		"fallback": "devicon:cilium",
	});
}

export default Component;
