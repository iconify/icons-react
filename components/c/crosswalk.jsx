import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z13ah3brv.css';
import '../../css/w/w2p09zbnu.css';
import '../../css/g/gnrcfpb7j.css';
import '../../css/e/e5rrkebzn.css';
import '../../css/e/ejp3bho_h.css';
import '../../css/p/p9iggabjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="z13ah3brv"/><path class="w2p09zbnu"/><rect class="gnrcfpb7j"/><rect class="e5rrkebzn"/><rect class="ejp3bho_h"/><rect class="p9iggabjl"/></g>`,
		"fallback": "nodo:crosswalk",
	});
}

export default Component;
