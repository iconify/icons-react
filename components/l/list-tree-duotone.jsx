import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ao_2ghv6i.css';
import '../../css/b/bfuh6j31z.css';
import '../../css/i/i77cnbokz.css';
import '../../css/f/fe6k3rgfc.css';
import '../../css/p/phmg__b4g.css';
import '../../css/j/jjmdwv_7w.css';
import '../../css/f/f2m4wubik.css';
import '../../css/o/ojbs-udmz.css';
import '../../css/c/ceymn1b2c.css';
import '../../css/h/h11wgbexv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ao_2ghv6i"/><path class="bfuh6j31z"/><path class="i77cnbokz"/><path class="fe6k3rgfc"/><path class="phmg__b4g"/><path class="jjmdwv_7w"/><path class="f2m4wubik"/><path class="ojbs-udmz"/><path class="ceymn1b2c"/><path class="h11wgbexv"/></g>`,
		"fallback": "kineticons:list-tree-duotone",
	});
}

export default Component;
